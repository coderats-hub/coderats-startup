// The six founders (SPEC-002, AC-10; roles and GitHub handles given by Mariana on 2026-11-27). No bios or photos.
// The area of each role is translated in the dictionaries (`people.areas`).
// `email` is shown as a contact link once provided; never invent one.
export type Role = 'CEO' | 'CTO' | 'CPO' | 'COO' | 'CFO' | 'CMO';
export type Founder = { name: string; role: Role; github: string; email?: string };

export const founders: readonly Founder[] = [
  { name: 'Mariana Almeida', role: 'CEO', github: 'marialmeida1' },
  { name: 'Gustavo Henrique', role: 'CTO', github: 'ghrCastro' },
  { name: 'Felipe Barros', role: 'CPO', github: 'nkdwon' },
  { name: 'Arthur Carvalho', role: 'COO', github: 'ArthurCRodrigues' },
  { name: 'Matheus Almeida', role: 'CFO', github: 'matheusmra' },
  { name: 'Alice Salim', role: 'CMO', github: 'alicesalim' },
];
