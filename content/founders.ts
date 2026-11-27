// The six founders (SPEC-002, AC-10; roles and GitHub handles given by Mariana on 2026-11-27). No bios or photos.
// `email` is shown as a contact link once provided; never invent one.
export type Founder = { name: string; role: string; area: string; github: string; email?: string };

export const founders: readonly Founder[] = [
  { name: 'Mariana Almeida', role: 'CEO', area: 'Direção executiva', github: 'marialmeida1' },
  { name: 'Gustavo Henrique', role: 'CTO', area: 'Tecnologia', github: 'ghrCastro' },
  { name: 'Felipe Barros', role: 'CPO', area: 'Produto', github: 'nkdwon' },
  { name: 'Arthur Carvalho', role: 'COO', area: 'Operações', github: 'ArthurCRodrigues' },
  { name: 'Matheus Almeida', role: 'CFO', area: 'Finanças', github: 'matheusrma' },
  { name: 'Alice Salim', role: 'CMO', area: 'Marketing', github: 'alicesalim' },
];
