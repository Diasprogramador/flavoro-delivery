/** Formata um valor em reais no padrão do app: `R$ 12,49`. */
export const money = (n: number) => 'R$ ' + n.toFixed(2).replace('.', ',')

/** "3 itens" / "1 item" */
export const plural = (n: number, one: string, many: string) =>
  n + ' ' + (n === 1 ? one : many)

/**
 * Texto em caixa baixa e sem acento, para comparar busca com catálogo —
 * quem digita "arabe" precisa achar "Árabe".
 */
export const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
