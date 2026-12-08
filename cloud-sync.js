import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut,
  onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  onSnapshot,
  serverTimestamp
} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js';

const RUNTIME_CONFIG_KEY = 'santa_teresa_firebase_runtime_cfg_v1';
const APP_ID = window.CLOUD_APP_ID || 'santa-teresa-ti-2026';

function getEffectiveConfig() {
  const fileCfg = window.FIREBASE_CONFIG || {};
  if (fileCfg.apiKey && fileCfg.projectId && fileCfg.authDomain) {
    return fileCfg;
  }
  try {
    const saved = localStorage.getItem(RUNTIME_CONFIG_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.apiKey && parsed.projectId && parsed.authDomain) {
        return parsed;
      }
    }
  } catch { /* ignore */ }
  return null;
}

let app = null;
let auth = null;
let db = null;
let currentUser = null;
let unsubDoc = null;
let saveDebounce = null;
let applyingRemote = false;
let lastLocalUpdatedAt = 0;

function emitStatus(status, detail) {
  window.dispatchEvent(new CustomEvent('cloud-sync-status', {
    detail: { status, detail, user: currentUser }
  }));
}

function getDocRef(uid) {
  return doc(db, 'users', uid, 'concursos', APP_ID);
}

async function initFirebase() {
  const cfg = getEffectiveConfig();
  if (!cfg) {
    emitStatus('unconfigured', 'Firebase ainda não configurado');
    return false;
  }
  if (app) return true;

  try {
    app = initializeApp(cfg);
    auth = getAuth(app);
    db = getFirestore(app);

    // Processa retorno de redirect (usado como fallback no celular)
    getRedirectResult(auth).catch(err => {
      console.warn('Redirect auth info:', err);
    });

    onAuthStateChanged(auth, async user => {
      currentUser = user || null;
      if (unsubDoc) {
        unsubDoc();
        unsubDoc = null;
      }

      if (!user) {
        emitStatus('signed-out', 'Modo local (entre com Google para sincronizar)');
        return;
      }

      emitStatus('syncing', 'Conectando à nuvem...');
      try {
        const ref = getDocRef(user.uid);
        const snap = await getDoc(ref);

        const localState = window.__GET_STUDY_STATE ? window.__GET_STUDY_STATE() : null;
        const localTs = Number(localState && localState._updatedAt) || 0;

        if (!snap.exists()) {
          if (localState) {
            await setDoc(ref, {
              payload: localState,
              updatedAtMs: localTs || Date.now(),
              updatedAt: serverTimestamp(),
              appId: APP_ID
            });
          }
        } else {
          const remote = snap.data();
          const remoteTs = Number(remote && remote.updatedAtMs) || 0;
          if (remote && remote.payload && remoteTs > localTs) {
            applyingRemote = true;
            if (window.__APPLY_REMOTE_STATE) {
              window.__APPLY_REMOTE_STATE(remote.payload);
            }
            applyingRemote = false;
          } else if (localState && localTs > remoteTs) {
            await setDoc(ref, {
              payload: localState,
              updatedAtMs: localTs,
              updatedAt: serverTimestamp(),
              appId: APP_ID
            }, { merge: true });
          }
        }

        // Listener em tempo real para sincronizar entre PC e celular instantaneamente
        unsubDoc = onSnapshot(ref, docSnap => {
          if (!docSnap.exists()) return;
          if (docSnap.metadata.hasPendingWrites) return;
          const remote = docSnap.data();
          if (!remote || !remote.payload) return;
          const remoteTs = Number(remote.updatedAtMs) || 0;
          if (remoteTs <= lastLocalUpdatedAt) return;

          applyingRemote = true;
          lastLocalUpdatedAt = remoteTs;
          if (window.__APPLY_REMOTE_STATE) {
            window.__APPLY_REMOTE_STATE(remote.payload);
          }
          applyingRemote = false;
          emitStatus('synced', 'Sincronizado em tempo real');
        }, err => {
          console.error('Erro no listener Firestore:', err);
          emitStatus('error', 'Erro ao sincronizar (verifique regras do Firestore)');
        });

        emitStatus('synced', 'Sincronizado na nuvem');
      } catch (err) {
        console.error('Erro inicial Firestore:', err);
        emitStatus('error', 'Erro de permissão ou rede no Firestore');
      }
    });

    return true;
  } catch (err) {
    console.error('Erro ao inicializar Firebase:', err);
    emitStatus('error', 'Configuração Firebase inválida');
    return false;
  }
}

function schedulePush(stateObj) {
  if (applyingRemote || !currentUser || !db) return;
  const now = Date.now();
  stateObj._updatedAt = now;
  lastLocalUpdatedAt = now;

  emitStatus('saving', 'Salvando na nuvem...');
  clearTimeout(saveDebounce);
  saveDebounce = setTimeout(async () => {
    try {
      const ref = getDocRef(currentUser.uid);
      await setDoc(ref, {
        payload: stateObj,
        updatedAtMs: now,
        updatedAt: serverTimestamp(),
        appId: APP_ID
      }, { merge: true });
      emitStatus('synced', 'Sincronizado na nuvem');
    } catch (err) {
      console.error('Erro ao salvar no Firestore:', err);
      emitStatus('error', 'Falha ao salvar na nuvem (mantido local)');
    }
  }, 600);
}

async function loginWithGoogle() {
  const ready = await initFirebase();
  if (!ready || !auth) {
    return { ok: false, reason: 'unconfigured' };
  }
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  try {
    await signInWithPopup(auth, provider);
    return { ok: true };
  } catch (err) {
    if (err && (err.code === 'auth/popup-blocked' || err.code === 'auth/cancelled-popup-request')) {
      await signInWithRedirect(auth, provider);
      return { ok: true, redirect: true };
    }
    console.error('Erro no login Google:', err);
    return { ok: false, reason: err.code || err.message || 'unknown' };
  }
}

async function logout() {
  if (!auth) return;
  await signOut(auth);
}

function saveRuntimeConfig(cfgObj) {
  localStorage.setItem(RUNTIME_CONFIG_KEY, JSON.stringify(cfgObj));
  window.location.reload();
}

function clearRuntimeConfig() {
  localStorage.removeItem(RUNTIME_CONFIG_KEY);
  window.location.reload();
}

window.CLOUD_SYNC = {
  isConfigured: () => Boolean(getEffectiveConfig()),
  isRuntimeConfigured: () => Boolean(localStorage.getItem(RUNTIME_CONFIG_KEY)),
  loginWithGoogle,
  logout,
  schedulePush,
  saveRuntimeConfig,
  clearRuntimeConfig,
  getUser: () => currentUser
};

initFirebase();
