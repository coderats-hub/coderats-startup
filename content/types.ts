// Shape of the copy for one language. Every locale implements it fully, so a missing translation fails typecheck.
// Inline emphasis in strings: *itálico* and **negrito** (rendered by components/rich.tsx).

export type Status = 'decidido' | 'proposta' | 'aberto';

type Link = { href: string; label: string };

export type Dictionary = {
  meta: { title: string; description: string; shareTitle: string; shareImageAlt: string };
  a11y: {
    skipLink: string;
    home: string;
    sections: string;
    steps: string;
    founders: string;
    shifts: string;
    shiftFrom: string;
    shiftTo: string;
    email: (name: string) => string;
    github: (name: string, handle: string) => string;
  };
  theme: { toLight: string; toDark: string };
  /** Link to the other language, written in that language. */
  language: { label: string; short: string };
  nav: Link[];
  hero: { status: Status; title: string[]; lead: string; actions: Link[] };
  belief: {
    title: string;
    statement: string;
    gap: string;
    steps: { id: 'registro' | 'evidencia' | 'evolucao'; name: string; text: string }[];
    diagramLabel: string;
  };
  vision: {
    title: string;
    status: Status;
    statement: string;
    shifts: { from: string; to: string }[];
    trailCaption: string;
    trailLabel: string;
  };
  ecosystem: {
    title: string;
    intro: string;
    products: { id: 'club' | 'education' | 'enterprise'; name: string; text: string; link: Link }[];
    commitmentsTitle: string;
    commitments: string[];
  };
  way: { title: string; values: { status: Status; name: string; mantra: string }[] };
  manifesto: { title: string; status: Status; paragraphs: string[] };
  contact: { title: string; statement: string; topics: string[]; email: string; action: string; topicsLabel: string };
  people: { title: string; intro: string; areas: Record<'CEO' | 'CTO' | 'CPO' | 'COO' | 'CFO' | 'CMO', string> };
  footer: { links: Link[] };
  notFound: { title: string; back: string };
};
