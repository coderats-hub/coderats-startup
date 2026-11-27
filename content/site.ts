// All public copy of the site (pt-BR). Components never hold copy of their own.
// Source: SPEC-002 (coderats-workspace specs/002-institutional-identity/spec.md) and docs/product/brand.md.
// Inline emphasis: *itálico* and **negrito** (rendered by components/rich.tsx).
// `status` mirrors the spec tags; 'aberto' items document what is undecided and are never rendered.

export type Status = 'decidido' | 'proposta' | 'aberto';

// Order of the page: what we believe, where we are going, what we build, how we work, why, who.
export const nav = [
  { href: '#crenca', label: 'Crença' },
  { href: '#visao', label: 'Visão' },
  { href: '#ecossistema', label: 'Ecossistema' },
  { href: '#jeito', label: 'Jeito CodeRats' },
  { href: '#manifesto', label: 'Manifesto' },
  { href: '#pessoas', label: 'Pessoas' },
] as const;

export const hero = {
  status: 'decidido' as Status,
  removed: ['Esta é a versão final.', 'Esta é a melhor versão.'],
  added: 'Nenhuma versão é definitiva.',
  lead: 'Estudamos e aceleramos a evolução técnica de quem desenvolve software, a partir de *evidências do trabalho real*.',
  actions: [
    { href: '#crenca', label: 'Conhecer a CodeRats' },
    { href: '#ecossistema', label: 'Ver o ecossistema' },
  ],
};

export const belief = {
  title: 'Crença fundadora',
  statement: 'Sabemos registrar *tudo* o que um desenvolvedor produz. Ainda sabemos **pouco** sobre como ele *evolui*.',
  gap: 'É nessa lacuna que a **CodeRats** trabalha.',
  steps: [
    { id: 'registro', name: 'Registro', text: 'Commits, revisões, pull requests.' },
    { id: 'evidencia', name: 'Evidência', text: 'O que o trabalho revela, lido com critério.' },
    { id: 'evolucao', name: 'Evolução', text: 'O que cada pessoa faz com isso depois.' },
  ],
  diagramLabel:
    'Diagrama: pontos de commits espalhados viram evidências conectadas e depois uma linha de evolução que sobe.',
};

export const vision = {
  title: 'Visão',
  status: 'proposta' as Status,
  statement: 'Um futuro em que a evolução técnica seja compreendida com o *mesmo rigor* com que o software é construído.',
  shifts: [
    { from: 'Quanto foi entregue', to: 'O que foi aprendido' },
    { from: 'Rótulos sobre pessoas', to: 'Evidências sobre o trabalho' },
    { from: 'Avaliação como sentença', to: 'Avaliação como conversa' },
  ],
  trailCaption: 'Evolução real sobe, estaciona, recua e volta a subir.',
  trailLabel: 'Linha de contribuições que sobe, estabiliza, recua e volta a subir',
};

export const ecosystem = {
  title: 'Ecossistema',
  intro: 'Três frentes, os mesmos fundamentos: *métricas técnicas*, *avaliação de código* e *evolução contínua*.',
  products: [
    {
      id: 'club',
      name: 'CodeRats Club',
      text: 'Comunidade onde desenvolvedores praticam com trabalho real, em Colônias, check-ins e temporadas.',
      link: { href: 'https://coderats.club', label: 'coderats.club' },
    },
    {
      id: 'education',
      name: 'CodeRats Education',
      text: 'Para ambientes de ensino: entender e desenvolver as capacidades técnicas de estudantes.',
      link: { href: 'https://coderats.education', label: 'coderats.education' },
    },
    {
      id: 'enterprise',
      name: 'CodeRats Enterprise',
      text: 'Para organizações: desenvolvimento técnico de times e leitura responsável de contribuições.',
      link: { href: 'https://coderats.enterprises', label: 'coderats.enterprises' },
    },
  ],
  commitmentsTitle: 'Os mesmos limites',
  commitments: [
    'Evidência técnica **não é certificação** de competência.',
    'Toda avaliação automatizada mostra **critérios e limites**.',
    'Dados de quem desenvolve **não são mercadoria**.',
    'Um retrato técnico mostra **um momento**.',
  ],
};

export const way = {
  title: 'Jeito CodeRats',
  philosophy: 'Nenhuma versão é definitiva. *Toda versão tem valor.*',
  values: [
    { status: 'proposta' as Status, name: 'Dúvida com método', mantra: 'Questione até as nossas certezas.' },
    { status: 'proposta' as Status, name: 'Coragem com rigor', mantra: 'Nem toda tentativa precisa funcionar. Toda tentativa precisa ensinar.' },
    { status: 'proposta' as Status, name: 'Evidência com humildade', mantra: 'Evidência não é veredito.' },
    { status: 'proposta' as Status, name: 'Decisões com dono', mantra: 'Qualquer pessoa propõe. Cada decisão tem um responsável.' },
    { status: 'proposta' as Status, name: 'Evoluir junto', mantra: 'Conhecimento guardado não evolui ninguém.' },
  ],
};

export const manifesto = {
  title: 'Manifesto',
  status: 'proposta' as Status,
  paragraphs: [
    '**Todo software começa incompleto.** Toda pessoa que escreve software também.',
    'Sabemos medir quanto foi feito. Sabemos muito menos sobre como alguém aprendeu a fazer melhor. A CodeRats existe para estudar essa pergunta *com seriedade*.',
    'O trabalho real deixa evidências. Lidas com rigor, elas mostram práticas, decisões e caminhos de crescimento. *Nenhuma nota resume uma pessoa.*',
    'Evoluir inclui pausar, revisar e tentar outra vez. Uma tentativa que ensina não fracassou.',
  ],
  closing: 'Esta é a nossa versão atual. **Nenhuma versão é definitiva.**',
};

export const people = {
  title: 'Pessoas',
  intro: 'Os seis fundadores da CodeRats.',
};

// Documents what is still undecided (spec "Em aberto"). Never rendered.
export const open = [
  { status: 'aberto' as Status, topic: 'Regras de votação e desempate entre os fundadores' },
  { status: 'aberto' as Status, topic: 'Logo e paleta oficiais da empresa' },
  { status: 'aberto' as Status, topic: 'Hospedagem e domínio do site' },
];
