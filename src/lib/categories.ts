// O backend filtra por texto exato; os valores têm de ser iguais aos usados ao publicar produtos.
export const CATEGORIES: { value: string; label: string }[] = [
  { value: 'telefones', label: 'Telefones' },
  { value: 'acessorios', label: 'Acessórios' },
  { value: 'audio', label: 'Áudio' },
  { value: 'computadores', label: 'Computadores' },
  { value: 'relogios', label: 'Relógios inteligentes' },
];

export const categoryLabel = (value: string) => CATEGORIES.find((c) => c.value === value)?.label ?? value;
