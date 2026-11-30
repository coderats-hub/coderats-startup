// English copy, served at / (the default). Translated from content/pt.ts; keep both in step.
// `status` mirrors the spec tags. Components never hold copy of their own.
import type { Dictionary } from './types';

export const en: Dictionary = {
  meta: {
    title: 'CodeRats',
    description: 'CodeRats studies and accelerates the technical evolution of people who build software, based on evidence from real work.',
    shareTitle: 'CodeRats. Real work becomes evidence.',
    shareImageAlt: 'CodeRats. Real work becomes evidence. Evidence becomes evolution.',
  },
  a11y: {
    skipLink: 'Skip to content',
    home: 'CodeRats, top of the page',
    sections: 'Sections',
    steps: 'From record to evolution',
    founders: 'Founders',
    shifts: 'What we want to change',
    shiftFrom: 'From ',
    shiftTo: 'to ',
    email: (name) => `Email ${name}`,
    github: (name, handle) => `${name} on GitHub: @${handle}`,
  },
  theme: { toLight: 'Switch to light theme', toDark: 'Switch to dark theme' },
  language: { label: 'Ver em português', short: 'PT' },
  nav: [
    { href: '#belief', label: 'Belief' },
    { href: '#vision', label: 'Vision' },
    { href: '#ecosystem', label: 'Ecosystem' },
    { href: '#way', label: 'The CodeRats way' },
    { href: '#manifesto', label: 'Manifesto' },
    { href: '#people', label: 'People' },
    { href: '#contact', label: 'Contact' },
  ],
  hero: {
    status: 'decidido',
    title: ['Real work becomes *evidence*.', 'Evidence becomes *evolution*.'],
    lead: 'CodeRats studies and accelerates the technical evolution of people who build software.',
    actions: [
      { href: '#belief', label: 'Meet CodeRats' },
      { href: '#ecosystem', label: 'See the ecosystem' },
    ],
  },
  belief: {
    title: 'Founding belief',
    statement: 'We can record *everything* a developer produces. We still know **little** about how they *evolve*.',
    gap: 'That gap is where **CodeRats** works.',
    steps: [
      { id: 'registro', name: 'Record', text: 'Commits, reviews, pull requests.' },
      { id: 'evidencia', name: 'Evidence', text: 'What the work reveals, read with care.' },
      { id: 'evolucao', name: 'Evolution', text: 'What each person does with it next.' },
    ],
    diagramLabel: 'Diagram: scattered commit dots become connected evidence, then a line of evolution that rises.',
  },
  vision: {
    title: 'Vision',
    status: 'proposta',
    statement: 'A future where technical evolution is understood with the *same rigor* used to build software.',
    shifts: [
      { from: 'How much was delivered', to: 'What was learned' },
      { from: 'Labels about people', to: 'Evidence about the work' },
      { from: 'Evaluation as a verdict', to: 'Evaluation as a conversation' },
    ],
    trailCaption: 'Real evolution rises, levels off, dips and rises again.',
    trailLabel: 'A line of contributions that rises, levels off, dips and rises again',
  },
  ecosystem: {
    title: 'Ecosystem',
    intro: 'Three fronts, the same foundations: *technical metrics*, *code evaluation* and *continuous evolution*.',
    products: [
      {
        id: 'club',
        name: 'CodeRats Club',
        text: 'A community where developers practice with real work, through Colonies, check-ins and seasons.',
        link: { href: 'https://coderats.club', label: 'coderats.club' },
      },
      {
        id: 'education',
        name: 'CodeRats Education',
        text: 'For learning environments: understanding and developing the technical skills of students.',
        link: { href: 'https://coderats.education', label: 'coderats.education' },
      },
      {
        id: 'enterprise',
        name: 'CodeRats Enterprise',
        text: 'For organizations: technical development of teams and a responsible reading of contributions.',
        link: { href: 'https://coderats.enterprises', label: 'coderats.enterprises' },
      },
    ],
    commitmentsTitle: 'The same limits',
    commitments: [
      'Technical evidence **is not a certification** of competence.',
      'Every automated evaluation shows its **criteria and limits**.',
      'Developer data **is not a commodity**.',
      'A technical portrait shows **one moment**.',
    ],
  },
  way: {
    title: 'The CodeRats way',
    values: [
      { status: 'proposta', name: 'Doubt with method', mantra: 'Question even our certainties.' },
      { status: 'proposta', name: 'Courage with rigor', mantra: 'Not every attempt has to work. Every attempt has to teach.' },
      { status: 'proposta', name: 'Evidence with humility', mantra: 'Evidence is not a verdict.' },
      { status: 'proposta', name: 'Decisions with owners', mantra: 'Anyone can propose. Every decision has an owner.' },
      { status: 'proposta', name: 'Evolve together', mantra: 'Knowledge kept to yourself helps no one evolve.' },
    ],
  },
  manifesto: {
    title: 'Manifesto',
    status: 'proposta',
    paragraphs: [
      '**All software starts incomplete.** So does everyone who writes it.',
      'We know how to measure how much was done. We know far less about how someone learned to do it better. CodeRats exists to study that question *seriously*.',
      'Real work leaves evidence. Read with rigor, it shows practices, decisions and paths of growth. *No score sums up a person.*',
      'Evolving includes pausing, reviewing and trying again. An attempt that teaches has not failed.',
    ],
  },
  people: {
    title: 'People',
    intro: 'The six founders of CodeRats.',
    areas: {
      CEO: 'Executive leadership',
      CTO: 'Technology',
      CPO: 'Product',
      COO: 'Operations',
      CFO: 'Finance',
      CMO: 'Marketing',
    },
  },
  contact: {
    title: 'Contact',
    statement: 'Want to bring CodeRats to your *team* or your *classroom*? **Let’s talk.**',
    topicsLabel: 'Who we talk to',
    topics: ['Organizations and engineering teams', 'Schools, universities and bootcamps', 'Press and events'],
    email: 'contato@coderats.club',
    action: 'Email us',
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
  notFound: { title: 'This page does not exist.', back: 'Back to the home page' },
};
