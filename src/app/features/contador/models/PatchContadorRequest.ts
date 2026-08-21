export interface PatchContadorRequest {
  nome?: string;

  valorAtual?: number;
  incremento?: number;
  decremento?: number;
  valorInicial?: number;
  valorMinimo?: number;
  valorMaximo?: number | null;

  mostrarBotaoReset?: boolean;
  mostrarBotaoEditar?: boolean;
  subtracaoComoPrincipal?: boolean;
  mostrarLimites?: boolean;
  confirmarAntesResetar?: boolean;
  efeitoVisualAoClicar?: boolean;
  displayComBackground?: boolean;

  meta?: number | null;
}
