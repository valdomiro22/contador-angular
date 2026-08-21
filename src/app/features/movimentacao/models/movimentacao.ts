import { TipoMovimentacao } from "./tipo-movimentacao";

export interface Movimentacao {
  id: string;
  contadorId: string;
  quantidade: number;
  tipo: TipoMovimentacao;
  criadoEm: string;
}
