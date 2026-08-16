export interface Contador {
  id: string;
  nome: string;
  valorAtual: number | null;
  incremento: number | null;
  decremento: number | null;

  valorInicial: number | null;
  valorMinimo: number | null;
  valorMaximo: number | null;
  meta: number | null;

  // mostrarBotaoReset: boolean;
  // mostrarBotaoEditar: boolean;
  // subtracaoComoPrincipal: boolean;
  // mostrarLimites: boolean;
  // confirmarAntesResetar: boolean;
  // efeitoVisualAoClicar: boolean;

  criadoEm: string;
  editadoEm: string | null;
}