export const rupiah = n => (Number(n||0)).toLocaleString('id-ID', {style:'currency', currency:'IDR', maximumFractionDigits:0});
export function qs(p){ return Object.fromEntries(new URLSearchParams(p)) }
