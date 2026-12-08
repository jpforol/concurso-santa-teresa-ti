window.CONCURSO_DATA = {
  meta: {
    cargo: 'Analista de Tecnologia da Informação',
    orgao: 'Prefeitura Municipal de Santa Teresa – ES',
    edital: 'Edital nº 1/2026',
    banca: 'Instituto ACCESS',
    siteBanca: 'https://www.access.org.br',
    provaISO: '2027-02-14T14:00:00-03:00',
    metaHoras: 111
  },

  milestones: [
    { id: 'ms-inscricao', date: '09/12/2026', title: 'Abertura das inscrições (14h)', desc: 'Site www.access.org.br · Taxa Nível Superior: R$ 57,00' },
    { id: 'ms-isencao', date: '09–10/12/2026', title: 'Pedido de isenção da taxa (se aplicável)', desc: 'CadÚnico (Lei Estadual nº 9.652/2011) ou PcD (Lei Municipal nº 2.894/2023)' },
    { id: 'ms-fim-insc', date: '14/01/2027', title: 'Último dia de inscrição (23h59)', desc: 'Conferir dados cadastrais e opção de cargo antes do encerramento' },
    { id: 'ms-boleto', date: '15/01/2027', title: 'Data limite para pagamento do boleto', desc: 'Sem confirmação de pagamento, a inscrição não é validada' },
    { id: 'ms-def-pre', date: '20/01/2027', title: 'Deferimento preliminar das inscrições', desc: 'Conferir nome na lista (prazo de recurso em 21 e 22/01)' },
    { id: 'ms-def-fim', date: '01/02/2027', title: 'Deferimento definitivo das inscrições', desc: 'Confirmação oficial da homologação da inscrição' },
    { id: 'ms-cci', date: '05/02/2027', title: 'Divulgação dos locais de prova (CCI)', desc: 'Imprimir Cartão de Confirmação de Inscrição e planejar deslocamento' },
    { id: 'ms-prova', date: '14/02/2027', title: 'DIA DA PROVA OBJETIVA (14h às 18h)', desc: 'Turno vespertino · Portões abrem às 13h · 40 questões (4 alternativas)' },
    { id: 'ms-gabarito', date: '15/02/2027', title: 'Gabarito preliminar (recursos 16–17/02)', desc: 'Conferir caderno de questões e avaliar recursos técnicos' },
    { id: 'ms-titulos', date: '14–16/04/2027', title: 'Envio online dos Títulos (até 4,0 pts)', desc: 'Especialização 360h (0,5 até 1,0), Mestrado (1,0), Doutorado (2,0)' }
  ],

  subjects: [
    { id: 'pt', name: 'Língua Portuguesa', short: 'Português', questions: 10, color: '#38bdf8' },
    { id: 'rlm', name: 'Raciocínio Lógico e Matemático', short: 'RLM', questions: 10, color: '#a78bfa' },
    { id: 'cg', name: 'Conhecimentos Gerais', short: 'Gerais', questions: 10, color: '#fbbf24' },
    { id: 'esp', name: 'Conhecimentos Específicos (TI + Leis)', short: 'Específicos', questions: 10, color: '#34d399' }
  ],

  topics: [
    // Língua Portuguesa
    { id: 'pt-01', subject: 'pt', group: 'Língua Portuguesa', priority: 'P1', title: 'Compreensão e interpretação de textos de gêneros variados' },
    { id: 'pt-02', subject: 'pt', group: 'Língua Portuguesa', priority: 'P1', title: 'Tipologia e gêneros textuais' },
    { id: 'pt-03', subject: 'pt', group: 'Língua Portuguesa', priority: 'P1', title: 'Coesão e coerência; mecanismos de referenciação; articuladores e relações lógico-discursivas' },
    { id: 'pt-04', subject: 'pt', group: 'Língua Portuguesa', priority: 'P2', title: 'Intertextualidade; estrutura argumentativa (tese, argumentos e estratégias argumentativas)' },
    { id: 'pt-05', subject: 'pt', group: 'Língua Portuguesa', priority: 'P2', title: 'Funções da linguagem; variação linguística; figuras de linguagem' },
    { id: 'pt-06', subject: 'pt', group: 'Língua Portuguesa', priority: 'P1', title: 'Significação das palavras: sinonímia, antonímia, homonímia, paronímia, polissemia, denotação e conotação' },
    { id: 'pt-07', subject: 'pt', group: 'Língua Portuguesa', priority: 'P1', title: 'Ortografia oficial (Acordo Ortográfico vigente) e acentuação gráfica' },
    { id: 'pt-08', subject: 'pt', group: 'Língua Portuguesa', priority: 'P2', title: 'Estrutura e formação de palavras' },
    { id: 'pt-09', subject: 'pt', group: 'Língua Portuguesa', priority: 'P1', title: 'Classes de palavras: emprego e flexão; tempos e modos verbais; vozes verbais' },
    { id: 'pt-10', subject: 'pt', group: 'Língua Portuguesa', priority: 'P1', title: 'Emprego e colocação dos pronomes (próclise, mesóclise, ênclise)' },
    { id: 'pt-11', subject: 'pt', group: 'Língua Portuguesa', priority: 'P1', title: 'Sintaxe da oração e do período: termos, coordenação, subordinação e orações reduzidas' },
    { id: 'pt-12', subject: 'pt', group: 'Língua Portuguesa', priority: 'P1', title: 'Concordância nominal e verbal' },
    { id: 'pt-13', subject: 'pt', group: 'Língua Portuguesa', priority: 'P1', title: 'Regência nominal e verbal' },
    { id: 'pt-14', subject: 'pt', group: 'Língua Portuguesa', priority: 'P1', title: 'Emprego do sinal indicativo de crase' },
    { id: 'pt-15', subject: 'pt', group: 'Língua Portuguesa', priority: 'P1', title: 'Pontuação (especialmente vírgula)' },
    { id: 'pt-16', subject: 'pt', group: 'Língua Portuguesa', priority: 'P1', title: 'Reescrita de frases e parágrafos: equivalência, transformação, substituição e reorganização textual' },
    { id: 'pt-17', subject: 'pt', group: 'Língua Portuguesa', priority: 'P2', title: 'Frase, oração e período: estrutura, classificação e relações semântico-sintáticas' },
    { id: 'pt-18', subject: 'pt', group: 'Língua Portuguesa', priority: 'P1', title: 'Redação Oficial (Manual da PR, 3ª ed.): atributos, pronomes de tratamento, padrão ofício e comunicações eletrônicas' },

    // Raciocínio Lógico e Matemático
    { id: 'rlm-01', subject: 'rlm', group: 'Raciocínio Lógico', priority: 'P1', title: 'Lógica proposicional: proposições, conectivos, tabelas-verdade, tautologia, contradição e contingência' },
    { id: 'rlm-02', subject: 'rlm', group: 'Raciocínio Lógico', priority: 'P1', title: 'Implicação, equivalência lógica e negação de proposições compostas (Leis de De Morgan)' },
    { id: 'rlm-03', subject: 'rlm', group: 'Raciocínio Lógico', priority: 'P1', title: 'Quantificadores e negação de proposições quantificadas' },
    { id: 'rlm-04', subject: 'rlm', group: 'Raciocínio Lógico', priority: 'P1', title: 'Lógica de argumentação: argumentos válidos, silogismos, falácias e diagramas lógicos' },
    { id: 'rlm-05', subject: 'rlm', group: 'Raciocínio Lógico', priority: 'P1', title: 'Associação lógica e problemas de verdades e mentiras' },
    { id: 'rlm-06', subject: 'rlm', group: 'Raciocínio Lógico', priority: 'P1', title: 'Sequências lógicas (números, letras, palavras, figuras) e princípio da regressão/reversão' },
    { id: 'rlm-07', subject: 'rlm', group: 'Matemática', priority: 'P1', title: 'Conjuntos numéricos, operações, noções de conjuntos e diagramas de Venn' },
    { id: 'rlm-08', subject: 'rlm', group: 'Matemática', priority: 'P1', title: 'Razão, proporção, grandezas/divisão proporcional e regra de três simples e composta' },
    { id: 'rlm-09', subject: 'rlm', group: 'Matemática', priority: 'P1', title: 'Porcentagem, acréscimos/descontos sucessivos e juros simples e compostos' },
    { id: 'rlm-10', subject: 'rlm', group: 'Matemática', priority: 'P1', title: 'Equações, inequações e funções do 1º e do 2º graus' },
    { id: 'rlm-11', subject: 'rlm', group: 'Matemática', priority: 'P2', title: 'Análise combinatória (PFC, permutação, arranjo, combinação) e probabilidade' },
    { id: 'rlm-12', subject: 'rlm', group: 'Matemática', priority: 'P2', title: 'Estatística descritiva: média, moda, mediana, variância, desvio padrão, tabelas e gráficos' },
    { id: 'rlm-13', subject: 'rlm', group: 'Matemática', priority: 'P2', title: 'Progressões aritméticas (PA) e geométricas (PG)' },
    { id: 'rlm-14', subject: 'rlm', group: 'Matemática', priority: 'P2', title: 'Sistemas lineares' },
    { id: 'rlm-15', subject: 'rlm', group: 'Matemática', priority: 'P2', title: 'Geometria plana e espacial (perímetros, áreas e volumes básicos)' },
    { id: 'rlm-16', subject: 'rlm', group: 'Matemática', priority: 'P3', title: 'Funções exponenciais e logarítmicas' },
    { id: 'rlm-17', subject: 'rlm', group: 'Matemática', priority: 'P3', title: 'Matrizes e determinantes' },
    { id: 'rlm-18', subject: 'rlm', group: 'Matemática', priority: 'P3', title: 'Trigonometria' },
    { id: 'rlm-19', subject: 'rlm', group: 'Matemática', priority: 'P3', title: 'Polinômios: operações, fatoração e raízes' },
    { id: 'rlm-20', subject: 'rlm', group: 'Matemática', priority: 'P3', title: 'Geometria analítica: plano cartesiano, distância, ponto médio, equações da reta e circunferência' },

    // Conhecimentos Gerais
    { id: 'cg-01', subject: 'cg', group: 'Santa Teresa – ES', priority: 'P1', title: 'História de Santa Teresa: origem, imigração italiana (1874/1875) e outros grupos formadores' },
    { id: 'cg-02', subject: 'cg', group: 'Santa Teresa – ES', priority: 'P1', title: 'Cultura de Santa Teresa: acontecimentos históricos, costumes, tradições, festas populares e patrimônio' },
    { id: 'cg-03', subject: 'cg', group: 'Santa Teresa – ES', priority: 'P1', title: 'Geografia e Meio Ambiente: Mata Atlântica, áreas protegidas (Augusto Ruschi, Santa Lúcia, Mello Leitão) e recursos hídricos' },
    { id: 'cg-04', subject: 'cg', group: 'Santa Teresa – ES', priority: 'P1', title: 'Economia, turismo, pontos turísticos, símbolos municipais e organização político-administrativa' },
    { id: 'cg-05', subject: 'cg', group: 'Espírito Santo', priority: 'P1', title: 'Estado do Espírito Santo: história, geografia, economia e cultura (com foco em Santa Teresa)' },
    { id: 'cg-06', subject: 'cg', group: 'Atualidades', priority: 'P1', title: 'Atualidades (2025–2026): Santa Teresa, ES, Brasil e mundo (política, economia, sociedade, educação, saúde, tecnologia, meio ambiente, segurança, cultura e esporte)' },

    // Conhecimentos Específicos — 4A: Legislação Local, E-Docs e Gestão Pública de TI
    { id: 'esp-01', subject: 'esp', group: '4A · Leis, E-Docs & Governança', priority: 'P1', title: 'Sistema E-Docs (ES): conceitos, captura, autuação, tramitação, assinatura eletrônica e gestão arquivística' },
    { id: 'esp-02', subject: 'esp', group: '4A · Leis, E-Docs & Governança', priority: 'P1', title: 'Lei Orgânica do Município de Santa Teresa/ES (Lei nº 973/1990)' },
    { id: 'esp-03', subject: 'esp', group: '4A · Leis, E-Docs & Governança', priority: 'P1', title: 'Estatuto dos Servidores Públicos de Santa Teresa/ES (Lei nº 1.800/2007)' },
    { id: 'esp-04', subject: 'esp', group: '4A · Leis, E-Docs & Governança', priority: 'P1', title: 'Plano de Carreira (LC nº 053/2026) e Código de Ética de Santa Teresa/ES' },
    { id: 'esp-05', subject: 'esp', group: '4A · Leis, E-Docs & Governança', priority: 'P1', title: 'Contratações de bens e serviços de TI: ETP, Termo de Referência, pesquisa de preços, gestão e fiscalização de contratos' },
    { id: 'esp-06', subject: 'esp', group: '4A · Leis, E-Docs & Governança', priority: 'P1', title: 'Governança e gestão de TI: PETI, PDTI, ITIL 4, COBIT 2019, gestão de projetos e indicadores de serviços' },
    { id: 'esp-07', subject: 'esp', group: '4A · Leis, E-Docs & Governança', priority: 'P2', title: 'Transformação digital no setor público (Governo Digital, serviços digitais, transparência)' },

    // 4B: Segurança, Redes e Infraestrutura
    { id: 'esp-08', subject: 'esp', group: '4B · Segurança, Redes & Infra', priority: 'P1', title: 'Segurança da Informação: princípios (CIDAN), gestão de riscos, controle de acesso, autenticação, criptografia e certificação digital' },
    { id: 'esp-09', subject: 'esp', group: '4B · Segurança, Redes & Infra', priority: 'P1', title: 'Defesa e Continuidade: firewall, IDS/IPS, vulnerabilidades, resposta a incidentes, PCN, política de backup e LGPD' },
    { id: 'esp-10', subject: 'esp', group: '4B · Segurança, Redes & Infra', priority: 'P1', title: 'Normas ABNT NBR ISO/IEC 27001 e 27002 (SGSI e controles)' },
    { id: 'esp-11', subject: 'esp', group: '4B · Segurança, Redes & Infra', priority: 'P1', title: 'Redes: modelos OSI e TCP/IP, endereçamento IPv4 (sub-redes/CIDR) e IPv6' },
    { id: 'esp-12', subject: 'esp', group: '4B · Segurança, Redes & Infra', priority: 'P1', title: 'Redes (serviços/ativos): roteamento, comutação, VLAN, Wi-Fi, VPN, DNS, DHCP, HTTP/HTTPS, SMTP e monitoramento' },
    { id: 'esp-13', subject: 'esp', group: '4B · Segurança, Redes & Infra', priority: 'P1', title: 'Infraestrutura: Windows Server, Linux (arquivos, permissões, serviços) e serviços de diretório (AD/LDAP)' },
    { id: 'esp-14', subject: 'esp', group: '4B · Segurança, Redes & Infra', priority: 'P1', title: 'Virtualização, contêineres (Docker), computação em nuvem (IaaS, PaaS, SaaS) e armazenamento (RAID/SAN/NAS)' },

    // 4C: Banco de Dados, BI, Eng. Software e Programação
    { id: 'esp-15', subject: 'esp', group: '4C · BD, BI, Eng. Software & Dev', priority: 'P1', title: 'Banco de Dados: modelagem conceitual, lógica e física; modelo relacional e normalização (1FN–3FN/BCNF)' },
    { id: 'esp-16', subject: 'esp', group: '4C · BD, BI, Eng. Software & Dev', priority: 'P1', title: 'SQL (DDL, DML, DCL), JOINs, subconsultas, transações (ACID), índices e otimização' },
    { id: 'esp-17', subject: 'esp', group: '4C · BD, BI, Eng. Software & Dev', priority: 'P2', title: 'SGBDs (administração, backup e recuperação) e noções de bancos NoSQL' },
    { id: 'esp-18', subject: 'esp', group: '4C · BD, BI, Eng. Software & Dev', priority: 'P2', title: 'Business Intelligence (BI): Data Warehouse, ETL, modelagem dimensional (Star/Snowflake), painéis e indicadores' },
    { id: 'esp-19', subject: 'esp', group: '4C · BD, BI, Eng. Software & Dev', priority: 'P1', title: 'Engenharia de Software: ciclo de vida, modelos de desenvolvimento e metodologias ágeis (Scrum, Kanban)' },
    { id: 'esp-20', subject: 'esp', group: '4C · BD, BI, Eng. Software & Dev', priority: 'P1', title: 'Engenharia de requisitos; análise e projeto orientados a objetos e UML' },
    { id: 'esp-21', subject: 'esp', group: '4C · BD, BI, Eng. Software & Dev', priority: 'P1', title: 'Testes de software (unitário, integração, sistema, aceitação, desempenho), homologação e qualidade' },
    { id: 'esp-22', subject: 'esp', group: '4C · BD, BI, Eng. Software & Dev', priority: 'P2', title: 'Controle de versões (Git), integração/entrega contínuas (CI/CD) e noções de DevOps' },
    { id: 'esp-23', subject: 'esp', group: '4C · BD, BI, Eng. Software & Dev', priority: 'P2', title: 'Programação: lógica, estruturas de dados, algoritmos e Programação Orientada a Objetos (POO)' },
    { id: 'esp-24', subject: 'esp', group: '4C · BD, BI, Eng. Software & Dev', priority: 'P2', title: 'Desenvolvimento Web (HTML5, CSS3, JS), APIs/Serviços Web (REST, JSON, XML), interoperabilidade, acessibilidade e usabilidade' },
    { id: 'esp-25', subject: 'esp', group: '4C · BD, BI, Eng. Software & Dev', priority: 'P3', title: 'Linguagens de uso corrente (Java, Python, PHP) — leitura básica de trechos de código' }
  ],

  weeks: [
    {
      id: 'S0',
      label: 'Semana 0',
      title: 'Setup & Diagnóstico',
      range: '09/12 a 13/12/2026',
      targetHours: 7.5,
      days: [
        {
          id: '2026-12-09', dateLabel: 'Qua 09/12', milestone: 'Inscrições abrem às 14h | Isenção 09–10/12', defaultMinutes: 120,
          blocks: [
            { id: '2026-12-09-b1', tag: 'Setup + Edital', text: 'Fazer inscrição em www.access.org.br + baixar leis municipais de Santa Teresa e manual do E-Docs.' },
            { id: '2026-12-09-b2', tag: 'Diagnóstico Pt. 1', text: 'Mini-Diagnóstico: resolver 10q de Português + 10q de RLM de provas recentes do Instituto ACCESS.' }
          ]
        },
        {
          id: '2026-12-10', dateLabel: 'Qui 10/12', milestone: 'Último dia para pedir isenção', defaultMinutes: 120,
          blocks: [
            { id: '2026-12-10-b1', tag: 'Diagnóstico Pt. 2', text: 'Resolver 10q de TI (ACCESS/similar), corrigir todas as 30 questões e lançar na aba Simulados.' },
            { id: '2026-12-10-b2', tag: 'Conhecimentos Gerais', text: 'Santa Teresa: história, colonização italiana (1874/1875), símbolos municipais e organização política.' }
          ]
        },
        {
          id: '2026-12-11', dateLabel: 'Sex 11/12', defaultMinutes: 120,
          blocks: [
            { id: '2026-12-11-b1', tag: 'Específicos · Leis', text: 'Lei Orgânica de Santa Teresa (nº 973/1990) — Parte 1: competências do município e organização dos poderes.' },
            { id: '2026-12-11-b2', tag: 'Português', text: 'Compreensão e interpretação de textos + tipologia e gêneros textuais (questões ACCESS).' }
          ]
        },
        {
          id: '2026-12-12', dateLabel: 'Sáb 12/12 (Leve)', defaultMinutes: 90,
          blocks: [
            { id: '2026-12-12-b1', tag: 'Revisão Leve', text: 'Revisar erros do diagnóstico (30m) + leitura leve sobre geografia, pontos turísticos e economia de Santa Teresa (1h).' }
          ]
        }
      ]
    },
    {
      id: 'S1',
      label: 'Semana 1',
      title: 'Fundamentos de Alto Retorno',
      range: '14/12 a 20/12/2026',
      targetHours: 11.5,
      days: [
        {
          id: '2026-12-14', dateLabel: 'Seg 14/12', defaultMinutes: 120,
          blocks: [
            { id: '2026-12-14-b1', tag: 'Específicos · TI', text: 'Engenharia de Software: ciclo de vida, modelos de desenvolvimento e metodologias ágeis (Scrum, Kanban).' },
            { id: '2026-12-14-b2', tag: 'Português', text: 'Ortografia oficial (Acordo vigente) e acentuação gráfica + questões.' }
          ]
        },
        {
          id: '2026-12-15', dateLabel: 'Ter 15/12', defaultMinutes: 120,
          blocks: [
            { id: '2026-12-15-b1', tag: 'RLM', text: 'Lógica Proposicional: proposições, conectivos e tabelas-verdade (tautologia, contradição, contingência).' },
            { id: '2026-12-15-b2', tag: 'Conhecimentos Gerais', text: 'Santa Teresa: geografia, Mata Atlântica, áreas protegidas (Augusto Ruschi, Santa Lúcia, Mello Leitão) e recursos hídricos.' }
          ]
        },
        {
          id: '2026-12-16', dateLabel: 'Qua 16/12', defaultMinutes: 120,
          blocks: [
            { id: '2026-12-16-b1', tag: 'Específicos · TI', text: 'Engenharia de Requisitos, Análise e Projeto OO e diagramas UML principais.' },
            { id: '2026-12-16-b2', tag: 'Específicos · Leis', text: 'Lei Orgânica de Santa Teresa — Parte 2: administração pública, servidores e finanças.' }
          ]
        },
        {
          id: '2026-12-17', dateLabel: 'Qui 17/12', defaultMinutes: 120,
          blocks: [
            { id: '2026-12-17-b1', tag: 'Português', text: 'Coesão, coerência, referenciação e conectivos/articuladores lógico-discursivos.' },
            { id: '2026-12-17-b2', tag: 'RLM', text: 'Equivalências lógicas e negação de proposições compostas (Leis de De Morgan).' }
          ]
        },
        {
          id: '2026-12-18', dateLabel: 'Sex 18/12', defaultMinutes: 120,
          blocks: [
            { id: '2026-12-18-b1', tag: 'Específicos · TI', text: 'Testes de software (unitário, integração, sistema, aceitação, desempenho), homologação e qualidade.' },
            { id: '2026-12-18-b2', tag: 'Conhecimentos Gerais', text: 'Santa Teresa: economia (agricultura, turismo, comércio), costumes, tradições e festas populares.' }
          ]
        },
        {
          id: '2026-12-19', dateLabel: 'Sáb 19/12 (Leve)', defaultMinutes: 90,
          blocks: [
            { id: '2026-12-19-b1', tag: 'Revisão + Questões', text: 'Revisão do Caderno de Erros da semana (45m) + bateria mista de 20 questões (45m).' }
          ]
        }
      ]
    },
    {
      id: 'S2',
      label: 'Semana 2',
      title: 'Banco de Dados, E-Docs e Lógica (Natal)',
      range: '21/12 a 27/12/2026',
      targetHours: 11.5,
      days: [
        {
          id: '2026-12-21', dateLabel: 'Seg 21/12', defaultMinutes: 120,
          blocks: [
            { id: '2026-12-21-b1', tag: 'Específicos · TI', text: 'Banco de Dados: modelagem conceitual/lógica/física, modelo relacional e normalização (1FN–3FN/BCNF).' },
            { id: '2026-12-21-b2', tag: 'Português', text: 'Classes de palavras, flexão, tempos/modos verbais e vozes verbais + questões.' }
          ]
        },
        {
          id: '2026-12-22', dateLabel: 'Ter 22/12', defaultMinutes: 120,
          blocks: [
            { id: '2026-12-22-b1', tag: 'RLM', text: 'Quantificadores (todo/algum/nenhum), negação de quantificadas e diagramas lógicos.' },
            { id: '2026-12-22-b2', tag: 'Conhecimentos Gerais', text: 'Estado do Espírito Santo: história e geografia (com foco nas relações com Santa Teresa).' }
          ]
        },
        {
          id: '2026-12-23', dateLabel: 'Qua 23/12', defaultMinutes: 120,
          blocks: [
            { id: '2026-12-23-b1', tag: 'Específicos · TI', text: 'SQL (DDL, DML, DCL): SELECT, JOINs, GROUP BY/HAVING e subconsultas.' },
            { id: '2026-12-23-b2', tag: 'Específicos · E-Docs', text: 'Sistema E-Docs (ES): conceitos, captura, autuação, tramitação, assinatura eletrônica e gestão documental.' }
          ]
        },
        {
          id: '2026-12-24', dateLabel: 'Qui 24/12', milestone: 'Véspera de Natal (ritmo normal)', defaultMinutes: 120,
          blocks: [
            { id: '2026-12-24-b1', tag: 'Português', text: 'Emprego e colocação pronominal (próclise, mesóclise, ênclise) e pronomes relativos.' },
            { id: '2026-12-24-b2', tag: 'RLM', text: 'Argumentação lógica (argumentos válidos, silogismos, falácias), associação lógica e verdades/mentiras.' }
          ]
        },
        {
          id: '2026-12-25', dateLabel: 'Sex 25/12', milestone: 'Natal (ritmo normal)', defaultMinutes: 120,
          blocks: [
            { id: '2026-12-25-b1', tag: 'Específicos · TI', text: 'BD: transações (ACID), índices, otimização, SGBDs, backup/recuperação e noções de NoSQL.' },
            { id: '2026-12-25-b2', tag: 'Conhecimentos Gerais', text: 'Estado do Espírito Santo: economia, cultura e atualidades estaduais.' }
          ]
        },
        {
          id: '2026-12-26', dateLabel: 'Sáb 26/12 (Leve)', defaultMinutes: 90,
          blocks: [
            { id: '2026-12-26-b1', tag: 'Revisão + Mini-Simulado', text: 'Revisão acumulada S1–S2 (45m) + Mini-Simulado de 20 questões mistas (45m).' }
          ]
        }
      ]
    },
    {
      id: 'S3',
      label: 'Semana 3',
      title: 'Redes, Estatuto e Matemática Base (Ano Novo)',
      range: '28/12/2026 a 03/01/2027',
      targetHours: 11.5,
      days: [
        {
          id: '2026-12-28', dateLabel: 'Seg 28/12', defaultMinutes: 120,
          blocks: [
            { id: '2026-12-28-b1', tag: 'Específicos · TI', text: 'Redes de Computadores: modelos OSI e TCP/IP, camadas e protocolos essenciais.' },
            { id: '2026-12-28-b2', tag: 'Português', text: 'Sintaxe da oração e do período: termos, coordenação, subordinação e orações reduzidas.' }
          ]
        },
        {
          id: '2026-12-29', dateLabel: 'Ter 29/12', defaultMinutes: 120,
          blocks: [
            { id: '2026-12-29-b1', tag: 'RLM', text: 'Conjuntos e diagramas de Venn + sequências lógicas e princípio da regressão/reversão.' },
            { id: '2026-12-29-b2', tag: 'Conhecimentos Gerais', text: 'Atualidades 2025–2026: Santa Teresa e Espírito Santo (notícias locais, infraestrutura, meio ambiente).' }
          ]
        },
        {
          id: '2026-12-30', dateLabel: 'Qua 30/12', defaultMinutes: 120,
          blocks: [
            { id: '2026-12-30-b1', tag: 'Específicos · TI', text: 'Redes: endereçamento IPv4 (classes, CIDR, sub-redes básicas) e IPv6.' },
            { id: '2026-12-30-b2', tag: 'Específicos · Leis', text: 'Estatuto dos Servidores (Lei nº 1.800/2007) — Parte 1: provimento, posse, exercício, estágio probatório e vacância.' }
          ]
        },
        {
          id: '2026-12-31', dateLabel: 'Qui 31/12', milestone: 'Véspera de Ano Novo (ritmo normal)', defaultMinutes: 120,
          blocks: [
            { id: '2026-12-31-b1', tag: 'Português', text: 'Pontuação (foco absoluto no uso correto da vírgula).' },
            { id: '2026-12-31-b2', tag: 'RLM', text: 'Razão, proporção, divisão proporcional e regra de três simples e composta.' }
          ]
        },
        {
          id: '2027-01-01', dateLabel: 'Sex 01/01', milestone: 'Ano Novo (ritmo normal)', defaultMinutes: 120,
          blocks: [
            { id: '2027-01-01-b1', tag: 'Específicos · TI', text: 'Redes: roteamento, comutação, VLAN, Wi-Fi, VPN, DNS, DHCP, HTTP/HTTPS, SMTP e monitoramento.' },
            { id: '2027-01-01-b2', tag: 'Conhecimentos Gerais', text: 'Atualidades 2025–2026: Brasil e Mundo (economia, política, tecnologia/IA e sustentabilidade).' }
          ]
        },
        {
          id: '2027-01-02', dateLabel: 'Sáb 02/01 (Leve)', defaultMinutes: 90,
          blocks: [
            { id: '2027-01-02-b1', tag: 'Revisão + Questões', text: 'Revisão do Caderno de Erros (45m) + bateria de 20 questões de Redes, Lógica e Português (45m).' }
          ]
        }
      ]
    },
    {
      id: 'S4',
      label: 'Semana 4',
      title: 'Segurança, Estatuto Pt. 2 & Simulado 1',
      range: '04/01 a 10/01/2027',
      targetHours: 12,
      days: [
        {
          id: '2027-01-04', dateLabel: 'Seg 04/01', defaultMinutes: 120,
          blocks: [
            { id: '2027-01-04-b1', tag: 'Específicos · TI', text: 'Segurança da Informação: princípios (CIDAN), riscos, controle de acesso, autenticação, criptografia e certificação digital.' },
            { id: '2027-01-04-b2', tag: 'Português', text: 'Concordância nominal e verbal + questões.' }
          ]
        },
        {
          id: '2027-01-05', dateLabel: 'Ter 05/01', defaultMinutes: 120,
          blocks: [
            { id: '2027-01-05-b1', tag: 'RLM', text: 'Porcentagem, acréscimos/descontos sucessivos e juros simples e compostos.' },
            { id: '2027-01-05-b2', tag: 'Conhecimentos Gerais', text: 'Atualidades 2025–2026: educação, saúde, segurança, cultura, artes e esporte.' }
          ]
        },
        {
          id: '2027-01-06', dateLabel: 'Qua 06/01', defaultMinutes: 120,
          blocks: [
            { id: '2027-01-06-b1', tag: 'Específicos · TI', text: 'Segurança: firewall, IDS/IPS, vulnerabilidades, resposta a incidentes, continuidade, backup e LGPD.' },
            { id: '2027-01-06-b2', tag: 'Específicos · Leis', text: 'Estatuto dos Servidores (Lei nº 1.800/2007) — Parte 2: direitos, licenças, deveres, proibições e PAD.' }
          ]
        },
        {
          id: '2027-01-07', dateLabel: 'Qui 07/01', defaultMinutes: 120,
          blocks: [
            { id: '2027-01-07-b1', tag: 'Português', text: 'Regência nominal e verbal + Emprego do sinal indicativo de crase.' },
            { id: '2027-01-07-b2', tag: 'RLM', text: 'Equações, inequações e funções do 1º e 2º graus.' }
          ]
        },
        {
          id: '2027-01-08', dateLabel: 'Sex 08/01', defaultMinutes: 120,
          blocks: [
            { id: '2027-01-08-b1', tag: 'Específicos · TI', text: 'Normas ABNT NBR ISO/IEC 27001 e 27002 (SGSI e controles de segurança).' },
            { id: '2027-01-08-b2', tag: 'Conhecimentos Gerais', text: 'Revisão geral de Santa Teresa + bateria de 20 questões municipais/regionais.' }
          ]
        },
        {
          id: '2027-01-09', dateLabel: 'Sáb 09/01 (Simulado)', milestone: 'SIMULADO 1 COMPLETO (40q)', defaultMinutes: 120,
          blocks: [
            { id: '2027-01-09-b1', tag: 'Simulado 1', text: 'Resolver 40 questões cronometradas (10 PT + 10 RLM + 10 CG + 10 Esp.) e lançar resultado na aba Simulados.' }
          ]
        }
      ]
    },
    {
      id: 'S5',
      label: 'Semana 5',
      title: 'Infraestrutura, Governança & Plano de Carreira',
      range: '11/01 a 17/01/2027',
      targetHours: 11.5,
      days: [
        {
          id: '2027-01-11', dateLabel: 'Seg 11/01', defaultMinutes: 120,
          blocks: [
            { id: '2027-01-11-b1', tag: 'Específicos · TI', text: 'Infraestrutura: Windows Server, Linux (arquivos, permissões, serviços) e serviços de diretório (AD/LDAP).' },
            { id: '2027-01-11-b2', tag: 'Português', text: 'Reescrita de frases/parágrafos e reorganização textual (manutenção de sentido e correção).' }
          ]
        },
        {
          id: '2027-01-12', dateLabel: 'Ter 12/01', defaultMinutes: 120,
          blocks: [
            { id: '2027-01-12-b1', tag: 'RLM', text: 'Análise combinatória (PFC, permutação, arranjo, combinação) e noções de probabilidade.' },
            { id: '2027-01-12-b2', tag: 'Conhecimentos Gerais', text: 'Revisão geral do Espírito Santo + atualização de notícias recentes.' }
          ]
        },
        {
          id: '2027-01-13', dateLabel: 'Qua 13/01', defaultMinutes: 120,
          blocks: [
            { id: '2027-01-13-b1', tag: 'Específicos · TI', text: 'Virtualização, contêineres (Docker), computação em nuvem (IaaS/PaaS/SaaS) e armazenamento (RAID/SAN/NAS).' },
            { id: '2027-01-13-b2', tag: 'Específicos · Leis', text: 'Plano de Carreira (LC nº 053/2026) e Código de Ética de Santa Teresa/ES.' }
          ]
        },
        {
          id: '2027-01-14', dateLabel: 'Qui 14/01', milestone: 'ÚLTIMO DIA de inscrição (23h59)!', defaultMinutes: 120,
          blocks: [
            { id: '2027-01-14-b1', tag: 'Português · Redação Oficial', text: 'Manual de Redação da Presidência (3ª ed.): atributos, pronomes de tratamento, padrão ofício e comunicações eletrônicas.' },
            { id: '2027-01-14-b2', tag: 'RLM', text: 'Estatística descritiva (média, moda, mediana, variância, desvio padrão) + tabelas e gráficos.' }
          ]
        },
        {
          id: '2027-01-15', dateLabel: 'Sex 15/01', milestone: 'ÚLTIMO DIA para pagar o boleto (R$ 57)!', defaultMinutes: 120,
          blocks: [
            { id: '2027-01-15-b1', tag: 'Específicos · Governança', text: 'PETI, PDTI, ITIL 4 (SVS, 4 dimensões, práticas) e COBIT 2019 (princípios, governança vs. gestão).' },
            { id: '2027-01-15-b2', tag: 'Conhecimentos Gerais', text: 'Bateria de 20 questões de Atualidades e Conhecimentos Gerais.' }
          ]
        },
        {
          id: '2027-01-16', dateLabel: 'Sáb 16/01 (Leve)', defaultMinutes: 90,
          blocks: [
            { id: '2027-01-16-b1', tag: 'Revisão Cirúrgica', text: 'Revisão profunda dos erros do Simulado 1 + revisão rápida da legislação municipal.' }
          ]
        }
      ]
    },
    {
      id: 'S6',
      label: 'Semana 6',
      title: 'Contratações de TI, BI, DevOps & Simulado 2',
      range: '18/01 a 24/01/2027',
      targetHours: 12,
      days: [
        {
          id: '2027-01-18', dateLabel: 'Seg 18/01', defaultMinutes: 120,
          blocks: [
            { id: '2027-01-18-b1', tag: 'Específicos · Contratações', text: 'Contratações de bens e serviços de TI: ETP, Termo de Referência, pesquisa de preços, gestão e fiscalização de contratos.' },
            { id: '2027-01-18-b2', tag: 'Português', text: 'Significação das palavras (sinonímia, homonímia, paronímia, polissemia, denotação/conotação) + figuras/funções.' }
          ]
        },
        {
          id: '2027-01-19', dateLabel: 'Ter 19/01', defaultMinutes: 120,
          blocks: [
            { id: '2027-01-19-b1', tag: 'RLM', text: 'Progressões aritméticas (PA) e geométricas (PG) + sistemas lineares.' },
            { id: '2027-01-19-b2', tag: 'Específicos · Gestão', text: 'Gestão de projetos de TI, indicadores de serviços (SLA/KPI) e Transformação Digital no setor público.' }
          ]
        },
        {
          id: '2027-01-20', dateLabel: 'Qua 20/01', milestone: 'Conferir deferimento preliminar da inscrição', defaultMinutes: 120,
          blocks: [
            { id: '2027-01-20-b1', tag: 'Específicos · BI', text: 'Business Intelligence: Data Warehouse, ETL, modelagem dimensional (Star/Snowflake), painéis e indicadores.' },
            { id: '2027-01-20-b2', tag: 'Específicos · DevOps', text: 'Controle de versões (Git), integração/entrega contínuas (CI/CD) e noções de DevOps.' }
          ]
        },
        {
          id: '2027-01-21', dateLabel: 'Qui 21/01', defaultMinutes: 120,
          blocks: [
            { id: '2027-01-21-b1', tag: 'Português', text: 'Estrutura e formação de palavras + estrutura argumentativa e intertextualidade.' },
            { id: '2027-01-21-b2', tag: 'RLM', text: 'Geometria plana e espacial (perímetros, áreas e volumes essenciais).' }
          ]
        },
        {
          id: '2027-01-22', dateLabel: 'Sex 22/01', defaultMinutes: 120,
          blocks: [
            { id: '2027-01-22-b1', tag: 'Específicos · Dev', text: 'Programação: lógica, estruturas de dados, algoritmos e Programação Orientada a Objetos (4 pilares).' },
            { id: '2027-01-22-b2', tag: 'Conhecimentos Gerais', text: 'Atualização de fatos de dez/2026–jan/2027 + revisão de Santa Teresa.' }
          ]
        },
        {
          id: '2027-01-23', dateLabel: 'Sáb 23/01 (Simulado)', milestone: 'SIMULADO 2 COMPLETO (40q)', defaultMinutes: 120,
          blocks: [
            { id: '2027-01-23-b1', tag: 'Simulado 2', text: 'Resolver 40 questões cronometradas, corrigir e atualizar o Caderno de Erros.' }
          ]
        }
      ]
    },
    {
      id: 'S7',
      label: 'Semana 7',
      title: 'Web/APIs, Fechamento do Edital & Reforço',
      range: '25/01 a 31/01/2027',
      targetHours: 11.5,
      days: [
        {
          id: '2027-01-25', dateLabel: 'Seg 25/01', defaultMinutes: 120,
          blocks: [
            { id: '2027-01-25-b1', tag: 'Específicos · Web/APIs', text: 'HTML5, CSS3, JavaScript, APIs/Serviços Web (REST, JSON, XML), interoperabilidade, acessibilidade e usabilidade.' },
            { id: '2027-01-25-b2', tag: 'Português', text: 'Bateria focada nos 3 temas com menor % de acerto no Simulado 2.' }
          ]
        },
        {
          id: '2027-01-26', dateLabel: 'Ter 26/01', defaultMinutes: 120,
          blocks: [
            { id: '2027-01-26-b1', tag: 'RLM · Revisão P1', text: 'Revisão ativa de Lógica Proposicional + Porcentagem/Regra de 3 (campeões de prova).' },
            { id: '2027-01-26-b2', tag: 'Específicos · P3', text: 'Linguagens (Java, Python, PHP): leitura rápida de sintaxe, tipagem e pequenos trechos de código.' }
          ]
        },
        {
          id: '2027-01-27', dateLabel: 'Qua 27/01', defaultMinutes: 120,
          blocks: [
            { id: '2027-01-27-b1', tag: 'Específicos · Revisão P1', text: 'Revisão de Sistema E-Docs (ES) + resumo prático de fluxos.' },
            { id: '2027-01-27-b2', tag: 'Específicos · Revisão P1', text: 'Revisão de Lei Orgânica + Estatuto dos Servidores + Plano de Carreira/Ética (artigos-chave).' }
          ]
        },
        {
          id: '2027-01-28', dateLabel: 'Qui 28/01', defaultMinutes: 120,
          blocks: [
            { id: '2027-01-28-b1', tag: 'Português', text: 'Bateria de 25 questões mistas do Instituto ACCESS (interpretação + gramática + redação oficial).' },
            { id: '2027-01-28-b2', tag: 'RLM · P3 Enxuto', text: 'Resumo de fórmulas P3 (exponencial/log, matrizes/determinantes, trigonometria, analítica/polinômios) — sem travar.' }
          ]
        },
        {
          id: '2027-01-29', dateLabel: 'Sex 29/01', defaultMinutes: 120,
          blocks: [
            { id: '2027-01-29-b1', tag: 'Específicos · Questões', text: 'Bateria de 25 questões mistas de Banco de Dados + Redes + Segurança.' },
            { id: '2027-01-29-b2', tag: 'Conhecimentos Gerais', text: 'Revisão rápida de Santa Teresa + Espírito Santo + Atualidades.' }
          ]
        },
        {
          id: '2027-01-30', dateLabel: 'Sáb 30/01 (Leve)', defaultMinutes: 90,
          blocks: [
            { id: '2027-01-30-b1', tag: 'Caderno de Erros', text: 'Revisão completa do Caderno de Erros acumulado nas 4 disciplinas (1h30).' }
          ]
        }
      ]
    },
    {
      id: 'S8',
      label: 'Semana 8',
      title: 'Lapidação por Questões & Simulado 3',
      range: '01/02 a 07/02/2027',
      targetHours: 12,
      days: [
        {
          id: '2027-02-01', dateLabel: 'Seg 01/02', milestone: 'Conferir deferimento definitivo das inscrições', defaultMinutes: 120,
          blocks: [
            { id: '2027-02-01-b1', tag: 'Específicos · Questões', text: 'Bateria de 25 questões: Engenharia de Software + Governança (ITIL/COBIT) + Contratações de TI.' },
            { id: '2027-02-01-b2', tag: 'Português', text: 'Só questões: pontuação, crase, regência, concordância e colocação pronominal.' }
          ]
        },
        {
          id: '2027-02-02', dateLabel: 'Ter 02/02', defaultMinutes: 120,
          blocks: [
            { id: '2027-02-02-b1', tag: 'RLM · Cronometrado', text: 'Bateria cronometrada de 20 questões (Lógica + Matemática básica + Combinatória/Estatística).' },
            { id: '2027-02-02-b2', tag: 'Específicos · Questões', text: 'Bateria de 25 questões: Infraestrutura (Linux/Windows/Cloud/Docker) + BI + Web/REST.' }
          ]
        },
        {
          id: '2027-02-03', dateLabel: 'Qua 03/02', defaultMinutes: 120,
          blocks: [
            { id: '2027-02-03-b1', tag: 'Específicos · Leis/E-Docs', text: 'Releitura cirúrgica dos prazos, licenças, penalidades do Estatuto, Lei Orgânica e E-Docs.' },
            { id: '2027-02-03-b2', tag: 'Português', text: 'Revisão de Redação Oficial (pronomes + padrão ofício) + interpretação e reescrita.' }
          ]
        },
        {
          id: '2027-02-04', dateLabel: 'Qui 04/02', defaultMinutes: 120,
          blocks: [
            { id: '2027-02-04-b1', tag: 'RLM · Erros', text: 'Refazer exclusivamente as questões erradas de RLM das semanas 1 a 7.' },
            { id: '2027-02-04-b2', tag: 'Conhecimentos Gerais', text: 'Simulado rápido de 20 questões sobre Santa Teresa, ES e Atualidades.' }
          ]
        },
        {
          id: '2027-02-05', dateLabel: 'Sex 05/02', milestone: 'BAIXAR E IMPRIMIR O CCI (Local de Prova)!', defaultMinutes: 120,
          blocks: [
            { id: '2027-02-05-b1', tag: 'Específicos · Erros', text: 'Refazer exclusivamente as questões erradas de TI das semanas 1 a 7.' },
            { id: '2027-02-05-b2', tag: 'Logística + Revisão', text: 'Conferir local de prova, rota/transporte até Santa Teresa e revisar checklist logístico.' }
          ]
        },
        {
          id: '2027-02-06', dateLabel: 'Sáb 06/02 (Ensaio)', milestone: 'SIMULADO 3 — ENSAIO GERAL (40q)', defaultMinutes: 120,
          blocks: [
            { id: '2027-02-06-b1', tag: 'Simulado 3', text: 'Ensaio geral (40 questões no horário da tarde com preenchimento de gabarito) + lançar nota.' }
          ]
        }
      ]
    },
    {
      id: 'S9',
      label: 'Semana 9',
      title: 'Reta Final: Revisão Turbo & Calma Mental',
      range: '08/02 a 14/02/2027',
      targetHours: 10,
      days: [
        {
          id: '2027-02-08', dateLabel: 'Seg 08/02', defaultMinutes: 120,
          blocks: [
            { id: '2027-02-08-b1', tag: 'Revisão Simulado 3', text: 'Correção fina e revisão dos erros do Simulado 3.' },
            { id: '2027-02-08-b2', tag: 'Turbo · Português', text: 'Revisão turbo: vírgula, crase, concordância, conectivos e Redação Oficial.' }
          ]
        },
        {
          id: '2027-02-09', dateLabel: 'Ter 09/02', defaultMinutes: 120,
          blocks: [
            { id: '2027-02-09-b1', tag: 'Turbo · RLM', text: 'Revisão turbo: tabela-verdade, negações, equivalências, fórmulas de porcentagem/juros/combinatória.' },
            { id: '2027-02-09-b2', tag: 'Turbo · Gerais', text: 'Revisão turbo: datas, nomes, geografia, áreas protegidas e símbolos de Santa Teresa + ES.' }
          ]
        },
        {
          id: '2027-02-10', dateLabel: 'Qua 10/02', defaultMinutes: 120,
          blocks: [
            { id: '2027-02-10-b1', tag: 'Turbo · TI 1', text: 'Revisão turbo: SQL/Normalização + Redes/IP + Segurança/ISO 27001/LGPD.' },
            { id: '2027-02-10-b2', tag: 'Turbo · TI 2', text: 'Revisão turbo: Scrum/UML/Testes + Cloud/Linux + ITIL 4/COBIT 2019/Contratações.' }
          ]
        },
        {
          id: '2027-02-11', dateLabel: 'Qui 11/02', defaultMinutes: 120,
          blocks: [
            { id: '2027-02-11-b1', tag: 'Turbo · Leis & E-Docs', text: 'Revisão turbo: E-Docs + Lei Orgânica + Estatuto + Plano de Carreira e Código de Ética.' },
            { id: '2027-02-11-b2', tag: 'Confiança', text: 'Bateria leve de 20 questões fáceis/médias para calibrar ritmo e confiança.' }
          ]
        },
        {
          id: '2027-02-12', dateLabel: 'Sex 12/02', defaultMinutes: 60,
          blocks: [
            { id: '2027-02-12-b1', tag: 'Caderno de Erros', text: 'Leitura final (1h) apenas dos erros reincidentes do Caderno de Erros. Encerrar cedo e descansar.' }
          ]
        },
        {
          id: '2027-02-13', dateLabel: 'Sáb 13/02 (Véspera)', milestone: 'Descanso + Separar documentos', defaultMinutes: 30,
          blocks: [
            { id: '2027-02-13-b1', tag: 'Checklist Logístico', text: 'Separar RG/CNH original, CCI impresso, 2–3 canetas transparentes (azul/preta), garrafa transparente sem rótulo. Dormir cedo!' }
          ]
        },
        {
          id: '2027-02-14', dateLabel: 'Dom 14/02 — DIA D', milestone: 'PROVA OBJETIVA (14h às 18h · Portões 13h)', defaultMinutes: 0,
          blocks: [
            { id: '2027-02-14-b1', tag: 'Execução da Prova', text: 'Chegar até 13h00. Começar pela disciplina de maior confiança, garantir fáceis primeiro e reservar 20 min finais para o cartão-resposta.' }
          ]
        }
      ]
    }
  ],

  examChecklist: [
    { id: 'ck-doc', text: 'Documento de identidade original com foto (RG, CNH física, conselho ou passaporte)' },
    { id: 'ck-cci', text: 'Cartão de Confirmação de Inscrição (CCI) impresso (disponível a partir de 05/02/2027)' },
    { id: 'ck-caneta', text: '2 a 3 canetas esferográficas de tinta azul ou preta, corpo transparente (proibido lápis/borracha/marca-texto)' },
    { id: 'ck-agua', text: 'Garrafa de água e lanche em embalagens transparentes e sem rótulos' },
    { id: 'ck-relogio', text: 'Deixar relógio (qualquer tipo), boné, óculos escuros e acessórios metálicos fora da sala (ou no envelope lacrado)' },
    { id: 'ck-celular', text: 'Celular completamente desligado (e alarmes desativados) antes de lacrar no envelope de segurança' },
    { id: 'ck-rota', text: 'Chegar ao local de prova com folga até 13h00 (abertura dos portões — prova das 14h às 18h)' }
  ],

  defaultSimulados: [
    { id: 'sim-0', name: 'Mini-Diagnóstico (30q)', date: '2026-12-09', maxPerSubject: 10, hasCG: false, pt: '', rlm: '', cg: '', esp: '', minutes: '' },
    { id: 'sim-1', name: 'Simulado 1 (40q)', date: '2027-01-09', maxPerSubject: 10, hasCG: true, pt: '', rlm: '', cg: '', esp: '', minutes: '' },
    { id: 'sim-2', name: 'Simulado 2 (40q)', date: '2027-01-23', maxPerSubject: 10, hasCG: true, pt: '', rlm: '', cg: '', esp: '', minutes: '' },
    { id: 'sim-3', name: 'Simulado 3 — Ensaio Geral (40q)', date: '2027-02-06', maxPerSubject: 10, hasCG: true, pt: '', rlm: '', cg: '', esp: '', minutes: '' }
  ]
};
