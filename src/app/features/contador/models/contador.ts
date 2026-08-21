export interface Contador {
  id: string;
  nome: string;
  valorAtual: number;
  incremento: number;
  decremento: number;
  valorInicial: number;
  valorMinimo: number;
  valorMaximo: number | null;
  meta: number | null;

  mostrarBotaoReset: boolean;
  mostrarBotaoEditar: boolean;
  subtracaoComoPrincipal: boolean;
  mostrarLimites: boolean;
  confirmarAntesResetar: boolean;
  efeitoVisualAoClicar: boolean;
  displayComBackground: boolean;

  criadoEm: string;
  editadoEm: string | null;
}
