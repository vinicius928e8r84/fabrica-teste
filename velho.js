const naoUsada = 1;
export function soma(a, b) {
  return a + b;
}
export function dobro(x) {
  return soma(x, x);
}
export function triplo(x) {
  return soma(dobro(x), x);
}
const outraNaoUsada = 2;
