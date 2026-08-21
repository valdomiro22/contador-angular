export interface PostContadorRequest {
  nome: string;

  valorAtual: number;
  incremento: number;
  decremento: number;
  valorInicial: number;
  valorMinimo: number;
  valorMaximo: number | null;

  meta: number | null;
}
