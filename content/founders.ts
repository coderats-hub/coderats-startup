// The six founders (SPEC-002, AC-10; roles updated by Mariana on 2026-11-27). No bios or photos.
// `email` is shown as a contact link once provided; never invent one.
export type Founder = { name: string; role: string; area: string; email?: string };

export const founders: readonly Founder[] = [
  { name: 'Mariana Almeida', role: 'CEO', area: 'Direção executiva' },
  { name: 'Gustavo Henrique', role: 'CTO', area: 'Tecnologia' },
  { name: 'Felipe Barros', role: 'CPO', area: 'Produto' },
  { name: 'Arthur Carvalho', role: 'COO', area: 'Operações' },
  { name: 'Matheus Almeida', role: 'CFO', area: 'Finanças' },
  { name: 'Alice Salim', role: 'CMO', area: 'Marketing' },
];
