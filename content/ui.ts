// Interface copy outside the page sections (pt-BR): metadata, accessibility labels, footer, 404.

export const meta = {
  title: 'CodeRats',
  description:
    'A CodeRats estuda e acelera a evolução técnica de quem desenvolve software, a partir de evidências do trabalho real.',
  shareTitle: 'CodeRats. Nenhuma versão é definitiva.',
};

export const a11y = {
  skipLink: 'Pular para o conteúdo',
  home: 'CodeRats, início da página',
  sections: 'Seções',
  removedLine: 'Versão anterior: ',
  addedLine: 'Versão atual: ',
  steps: 'Do registro à evolução',
  founders: 'Fundadores',
  shifts: 'O que queremos mudar',
  shiftFrom: 'De ',
  shiftTo: 'para ',
  email: (name: string) => `Enviar e-mail para ${name}`,
  github: (name: string, handle: string) => `GitHub de ${name}: @${handle}`,
};

export const theme = {
  toLight: 'Usar tema claro',
  toDark: 'Usar tema escuro',
};

export const footer = {
  rights: 'CodeRats',
  links: [
    { href: 'https://coderats.club', label: 'Club' },
    { href: 'https://coderats.education', label: 'Education' },
    { href: 'https://coderats.enterprises', label: 'Enterprise' },
    { href: 'https://github.com/coderats-hub', label: 'GitHub' },
  ],
};

export const notFound = {
  title: 'Esta página não existe.',
  back: 'Voltar para o início',
};
