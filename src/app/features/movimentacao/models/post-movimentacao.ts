import { TipoMovimentacao } from "./tipo-movimentacao";

export interface PostMovimentacaoRequest {
  contadorId: string;
  quantidade: number;
  tipo: TipoMovimentacao;
}
