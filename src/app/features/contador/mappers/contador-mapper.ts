import { Contador } from '../models/contador';
import { PutContadorRequest } from '../models/post-contador-request';
import { PostContadorRequest } from '../models/put-contador-request copy';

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
    criadoEm: contadorAtual.criadoEm,
    editadoEm: new Date().toISOString(),
  };
}
