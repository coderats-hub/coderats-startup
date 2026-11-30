// Portuguese copy (pt-BR), served at /pt/. Source: SPEC-002 and docs/product/brand.md.
// `status` mirrors the spec tags. Components never hold copy of their own.
import type { Dictionary } from './types';

export const pt: Dictionary = {
  meta: {
    title: 'CodeRats',
    description:
      'A CodeRats estuda e acelera a evolução técnica de quem desenvolve software, a partir de evidências do trabalho real.',
    shareTitle: 'CodeRats. Trabalho real vira evidência.',
    shareImageAlt: 'CodeRats. Trabalho real vira evidência. Evidência vira evolução.',
  },
  a11y: {
    skipLink: 'Pular para o conteúdo',
    home: 'CodeRats, início da página',
    sections: 'Seções',
    steps: 'Do registro à evolução',
    founders: 'Fundadores',
    shifts: 'O que queremos mudar',
    shiftFrom: 'De ',
    shiftTo: 'para ',
    email: (name) => `Enviar e-mail para ${name}`,
    github: (name, handle) => `GitHub de ${name}: @${handle}`,
  },
  theme: { toLight: 'Usar tema claro', toDark: 'Usar tema escuro' },
  language: { label: 'View in English', short: 'EN' },
  nav: [
    { href: '#belief', label: 'Crença' },
    { href: '#vision', label: 'Visão' },
    { href: '#ecosystem', label: 'Ecossistema' },
    { href: '#way', label: 'Jeito CodeRats' },
    { href: '#manifesto', label: 'Manifesto' },
    { href: '#people', label: 'Pessoas' },
    { href: '#contact', label: 'Contato' },
  ],
  hero: {
    status: 'decidido',
    title: ['Trabalho real vira *evidência*.', 'Evidência vira *evolução*.'],
    lead: 'A CodeRats estuda e acelera a evolução técnica de quem desenvolve software.',
    actions: [
      { href: '#belief', label: 'Conhecer a CodeRats' },
      { href: '#ecosystem', label: 'Ver o ecossistema' },
    ],
  },
  belief: {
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
  },
  vision: {
    title: 'Visão',
    status: 'proposta',
    statement: 'Um futuro em que a evolução técnica seja compreendida com o *mesmo rigor* com que o software é construído.',
    shifts: [
      { from: 'Quanto foi entregue', to: 'O que foi aprendido' },
      { from: 'Rótulos sobre pessoas', to: 'Evidências sobre o trabalho' },
      { from: 'Avaliação como sentença', to: 'Avaliação como conversa' },
    ],
    trailCaption: 'Evolução real sobe, estaciona, recua e volta a subir.',
    trailLabel: 'Linha de contribuições que sobe, estabiliza, recua e volta a subir',
  },
  ecosystem: {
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
  },
  way: {
    title: 'Jeito CodeRats',
    values: [
      { status: 'proposta', name: 'Dúvida com método', mantra: 'Questione até as nossas certezas.' },
      { status: 'proposta', name: 'Coragem com rigor', mantra: 'Nem toda tentativa precisa funcionar. Toda tentativa precisa ensinar.' },
      { status: 'proposta', name: 'Evidência com humildade', mantra: 'Evidência não é veredito.' },
      { status: 'proposta', name: 'Decisões com dono', mantra: 'Qualquer pessoa propõe. Cada decisão tem um responsável.' },
      { status: 'proposta', name: 'Evoluir junto', mantra: 'Conhecimento guardado não evolui ninguém.' },
    ],
  },
  manifesto: {
    title: 'Manifesto',
    status: 'proposta',
    paragraphs: [
      '**Todo software começa incompleto.** Toda pessoa que escreve software também.',
      'Sabemos medir quanto foi feito. Sabemos muito menos sobre como alguém aprendeu a fazer melhor. A CodeRats existe para estudar essa pergunta *com seriedade*.',
      'O trabalho real deixa evidências. Lidas com rigor, elas mostram práticas, decisões e caminhos de crescimento. *Nenhuma nota resume uma pessoa.*',
      'Evoluir inclui pausar, revisar e tentar outra vez. Uma tentativa que ensina não fracassou.',
    ],
  },
  people: {
    title: 'Pessoas',
    intro: 'Os seis fundadores da CodeRats.',
    areas: {
      CEO: 'Direção executiva',
      CTO: 'Tecnologia',
      CPO: 'Produto',
      COO: 'Operações',
      CFO: 'Finanças',
      CMO: 'Marketing',
    },
  },
  contact: {
    title: 'Contato',
    statement: 'Quer levar a CodeRats para o seu *time* ou para a sua *sala de aula*? **Vamos conversar.**',
    topicsLabel: 'Com quem conversamos',
    topics: ['Organizações e times de engenharia', 'Escolas, universidades e bootcamps', 'Imprensa e eventos'],
    email: 'contato@coderats.club',
    action: 'Enviar e-mail',
  },
  footer: {
    links: [
      { href: 'https://coderats.club', label: 'Club' },
      { href: 'https://coderats.education', label: 'Education' },
      { href: 'https://coderats.enterprises', label: 'Enterprise' },
      { href: 'https://github.com/coderats-hub', label: 'GitHub' },
      { href: 'mailto:contato@coderats.club', label: 'contato@coderats.club' },
    ],
  },
  notFound: { title: 'Esta página não existe.', back: 'Voltar para o início' },
};
