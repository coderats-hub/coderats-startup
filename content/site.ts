// All public copy of the site (pt-BR). Components never hold copy of their own.
// Source: SPEC-002 (coderats-workspace specs/002-institutional-identity/spec.md).
// `status` mirrors the spec tags: only 'decidido' and 'proposta' items may be rendered;
// 'aberto' items exist to document what is still undecided and are never shown as policy.

export type Status = 'decidido' | 'proposta' | 'aberto';

export const nav = [
  { href: '#crenca', label: 'Crença' },
  { href: '#manifesto', label: 'Manifesto' },
  { href: '#jeito', label: 'Jeito CodeRats' },
  { href: '#ecossistema', label: 'Ecossistema' },
  { href: '#pessoas', label: 'Pessoas' },
  { href: '#visao', label: 'Visão' },
] as const;

export const hero = {
  status: 'decidido' as Status,
  removed: ['Esta é a versão final.', 'Esta é a melhor versão.'],
  added: 'Nenhuma versão é definitiva.',
  lead:
    'A CodeRats estuda e acelera a evolução técnica de quem desenvolve software, a partir de evidências do trabalho real.',
  actions: [
    { href: '#manifesto', label: 'Ler o manifesto' },
    { href: '#ecossistema', label: 'Conhecer o ecossistema' },
  ],
};

export const belief = {
  title: 'Crença fundadora',
  statement:
    'Sabemos registrar tudo o que um desenvolvedor produz. Ainda sabemos pouco sobre como ele evolui.',
  body: [
    'Repositórios guardam commits, revisões e históricos inteiros. Mas registro não é compreensão. Um histórico mostra o que mudou no código e raramente mostra o que mudou em quem escreveu.',
    'É nessa lacuna que a CodeRats trabalha.',
  ],
  steps: [
    { name: 'Registro', text: 'O commit, o pull request, a revisão. O que já existe em qualquer repositório.' },
    { name: 'Evidência', text: 'O que o registro revela sobre práticas e decisões, avaliado com critérios explícitos.' },
    { name: 'Evolução', text: 'O que cada pessoa faz com isso na próxima versão do próprio trabalho.' },
  ],
};

export const manifesto = {
  title: 'Manifesto',
  status: 'proposta' as Status,
  paragraphs: [
    'Todo software começa incompleto. Toda pessoa que escreve software também.',
    'Passamos décadas criando ferramentas para registrar o que desenvolvedores produzem. Sabemos quanto foi feito. Sabemos muito menos sobre como alguém aprendeu a fazer melhor.',
    'A CodeRats existe para estudar essa pergunta com seriedade.',
    'Acreditamos que o trabalho real deixa evidências. Que essas evidências, lidas com rigor, ajudam a enxergar práticas, decisões e caminhos de crescimento. E que nenhuma nota resume uma pessoa.',
    'Por isso tratamos avaliação como instrumento, nunca como fim. Uma nota abre uma conversa. Um ranking convida à prática. Um retrato técnico mostra um momento, e momentos mudam.',
    'Acreditamos em melhoria contínua, não em produtividade sem fim. Evoluir inclui pausar, revisar, voltar atrás e tentar outra vez. Uma tentativa que ensina não fracassou.',
    'Boas ideias podem vir de qualquer lugar. Boas decisões precisam de alguém que responda por elas. Ninguém evolui sozinho.',
    'Questionamos o que a indústria aceita como óbvio, inclusive o que nós mesmos já afirmamos.',
  ],
  closing: ['Esta é a nossa versão atual.', 'Nenhuma versão é definitiva.'],
};

export const way = {
  title: 'Jeito CodeRats',
  philosophy: 'Nenhuma versão é definitiva. Toda versão tem valor.',
  intro:
    'Melhorar continuamente não significa produzir sem parar nem exigir perfeição. Significa tratar cada versão, de um código ou de uma pessoa, como ponto de partida para a próxima.',
  values: [
    {
      status: 'proposta' as Status,
      name: 'Dúvida com método',
      meaning: 'Questionamos premissas, inclusive as nossas, com argumentos e dados.',
      mantra: 'Questione até as nossas certezas.',
      behaviors: [
        'Toda proposta relevante registra as premissas que assume.',
        'Revisões perguntam “como sabemos?” antes de “gostei?”.',
      ],
    },
    {
      status: 'proposta' as Status,
      name: 'Coragem com rigor',
      meaning: 'Testamos ideias ousadas com hipótese, critério de sucesso e registro do aprendizado.',
      mantra: 'Nem toda tentativa precisa funcionar. Toda tentativa precisa ensinar.',
      behaviors: [
        'Experimentos começam com hipótese escrita e critério de parada.',
        'Todo experimento encerrado deixa registrado o que aprendemos.',
      ],
    },
    {
      status: 'proposta' as Status,
      name: 'Evidência com humildade',
      meaning: 'Usamos evidência para orientar, nunca para rotular, e dizemos os limites do que medimos.',
      mantra: 'Evidência não é veredito.',
      behaviors: [
        'Toda avaliação publicada informa de onde vem e o que não cobre.',
        'Nenhuma comunicação trata uma nota como certificação.',
      ],
    },
    {
      status: 'proposta' as Status,
      name: 'Ideias abertas, decisões com dono',
      meaning: 'Qualquer pessoa pode contribuir e discordar. Toda decisão tem um responsável claro.',
      mantra: 'Ideias não têm hierarquia. Decisões têm responsáveis.',
      behaviors: [
        'Discussões registram quem decide e até quando.',
        'Discordar é bem-vindo antes da decisão. Depois dela, todos se comprometem.',
      ],
    },
    {
      status: 'proposta' as Status,
      name: 'Evoluir junto',
      meaning: 'Compartilhamos o que aprendemos e ajudamos outras pessoas a evoluir.',
      mantra: 'Conhecimento guardado não evolui ninguém.',
      behaviors: [
        'Aprendizados viram documentação ou conversa aberta.',
        'Ritmo sustentável é tratado como requisito.',
      ],
    },
  ],
};

export type ProductStatus = 'em-operacao' | 'direcao-futura';

export const ecosystem = {
  title: 'Ecossistema',
  intro:
    'Três produtos sob o mesmo nome e os mesmos fundamentos: métricas técnicas, avaliação de código e contribuições, e evolução contínua.',
  products: [
    {
      id: 'club',
      name: 'CodeRats Club',
      status: 'em-operacao' as ProductStatus,
      statusLabel: 'Em operação',
      tagline: 'Seu código deixa evidências.',
      text: 'A comunidade onde desenvolvedores praticam com trabalho real. Em Colônias, cada check-in reúne commits do GitHub, recebe avaliação automatizada e entra em temporadas com rankings.',
      link: { href: 'https://coderats.club', label: 'Acessar coderats.club' },
    },
    {
      id: 'education',
      name: 'CodeRats Education',
      status: 'direcao-futura' as ProductStatus,
      statusLabel: 'Direção futura',
      tagline: null,
      text: 'Uma direção para ambientes de ensino: ajudar a entender e desenvolver as capacidades técnicas de estudantes a partir de atividades práticas.',
      link: null,
    },
    {
      id: 'enterprise',
      name: 'CodeRats Enterprise',
      status: 'direcao-futura' as ProductStatus,
      statusLabel: 'Direção futura',
      tagline: null,
      text: 'Uma direção para organizações: apoiar o desenvolvimento técnico de times e a interpretação responsável de contribuições de engenharia.',
      link: null,
    },
  ],
  commitmentsTitle: 'Os mesmos limites',
  commitments: [
    'Evidência técnica não é certificação de competência.',
    'Toda avaliação automatizada deve deixar claros seus critérios e seus limites.',
    'Dados de quem desenvolve não são mercadoria.',
    'Um retrato técnico mostra um momento. Momentos mudam.',
  ],
};

export const people = {
  title: 'Pessoas',
  intro:
    'Seis fundadores. Uma liderança estratégica centralizada, construída por deliberação coletiva: decisões institucionais relevantes são discutidas e votadas pelos seis.',
  principle: 'Ideias não têm hierarquia. Decisões têm responsáveis.',
};

export const vision = {
  title: 'Visão',
  status: 'proposta' as Status,
  statement:
    'Queremos um futuro em que a evolução técnica seja compreendida com o mesmo rigor com que o software é construído.',
  shifts: [
    { from: 'Quanto foi entregue', to: 'O que foi aprendido' },
    { from: 'Rótulos sobre pessoas', to: 'Evidências sobre o trabalho' },
    { from: 'Avaliação como sentença', to: 'Avaliação como conversa' },
  ],
  trailCaption:
    'Cada ponto é uma contribuição. A linha sobe, estaciona, recua e volta a subir. Evolução real raramente é uma reta.',
  closing: 'Nenhuma versão é definitiva. Inclusive esta.',
};

// Documents what is still undecided (spec "Em aberto"). Never rendered.
export const open = [
  { status: 'aberto' as Status, topic: 'Regras de votação e desempate entre os fundadores' },
  { status: 'aberto' as Status, topic: 'Logo e paleta oficiais da empresa' },
  { status: 'aberto' as Status, topic: 'Hospedagem e domínio do site' },
];
