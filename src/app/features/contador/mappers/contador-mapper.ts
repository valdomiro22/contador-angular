import { Contador } from '../models/contador';
import { PostContadorRequest } from '../models/post-contador-request';
import { PutContadorRequest } from '../models/put-contador-request';

export function postRequestParaContador(request: PostContadorRequest): Contador {
  return {
    id: crypto.randomUUID(),

    nome: request.nome,
    valorAtual: request.valorAtual,
    incremento: request.incremento,
    decremento: request.decremento,
    valorInicial: request.valorInicial,
    valorMinimo: request.valorMinimo,
    valorMaximo: request.valorMaximo,
    meta: request.meta,

    mostrarBotaoReset: true,
    mostrarBotaoEditar: true,
    subtracaoComoPrincipal: false,
    mostrarLimites: true,
    confirmarAntesResetar: true,
    efeitoVisualAoClicar: true,
    displayComBackground: true,

    criadoEm: new Date().toISOString(),
    editadoEm: null,
  };
}

export function putRequestParaContador(
  request: PutContadorRequest,
  contadorAtual: Contador,
): Contador {
  return {
    id: contadorAtual.id,

    nome: request.nome,
    valorAtual: request.valorAtual,
    incremento: request.incremento,
    decremento: request.decremento,
    valorInicial: request.valorInicial,
    valorMinimo: request.valorMinimo,
    valorMaximo: request.valorMaximo,
    meta: request.meta,

    mostrarBotaoReset: request.mostrarBotaoReset,
    mostrarBotaoEditar: request.mostrarBotaoEditar,
    subtracaoComoPrincipal: request.subtracaoComoPrincipal,
    mostrarLimites: request.mostrarLimites,
    confirmarAntesResetar: request.confirmarAntesResetar,
    efeitoVisualAoClicar: request.efeitoVisualAoClicar,
    displayComBackground: request.displayComBackground,

    criadoEm: contadorAtual.criadoEm,
    editadoEm: new Date().toISOString(),
  };
}
