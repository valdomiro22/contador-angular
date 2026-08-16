export interface PostContadorRequest {
  nome: string;
  valorAtual: number | null;
  incremento: number | null;
  decremento: number | null;
  valorInicial: number | null;
  valorMinimo: number | null;
  valorMaximo: number | null;
  meta: number | null;
}