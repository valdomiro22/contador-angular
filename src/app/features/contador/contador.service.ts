import { Injectable } from '@angular/core';
import { Contador } from './models/contador';
import { postRequestParaContador, putRequestParaContador } from './mappers/contador-mapper';
import { PostContadorRequest } from './models/post-contador-request';
import { PutContadorRequest } from './models/put-contador-request';
import { PatchContadorRequest } from './models/PatchContadorRequest';

@Injectable({
  providedIn: 'root',
})
export class ContadorService {
  private readonly chave = 'contador';

  listar(): Contador[] {
    const dados = localStorage.getItem(this.chave);
    return dados ? JSON.parse(dados) : [];
  }

  salvar(postContador: PostContadorRequest) {
    const contadores = this.listar();

    const contador: Contador = {
      id: crypto.randomUUID(),

      ...postContador,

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

    contadores.push(contador);

    this.salvarLista(contadores);
  }

  buscarPorId(id: string): Contador | undefined {
    return this.listar().find((contador) => contador.id === id);
  }

  editar(id: string, request: PutContadorRequest): void {
    const contadores = this.listar();
    const index = contadores.findIndex((contador) => contador.id === id);

    if (index === -1) return;

    const contadorAtual = contadores[index];
    contadores[index] = putRequestParaContador(request, contadorAtual); // Converte o putRequest para contador
    this.salvarLista(contadores);
  }

  incrementar(id: string): Contador | undefined {
    const contadores = this.listar();

    const index = contadores.findIndex((contador) => contador.id === id);

    if (index === -1) return undefined;

    const contador = contadores[index];

    contador.valorAtual += contador.incremento;
    contador.editadoEm = new Date().toISOString();

    this.salvarLista(contadores);

    return contador;
  }

  decrementar(id: string): Contador | undefined {
    const contadores = this.listar();

    const index = contadores.findIndex((contador) => contador.id === id);

    if (index === -1) return undefined;

    const contador = contadores[index];

    contador.valorAtual -= contador.incremento;
    contador.editadoEm = new Date().toISOString();

    this.salvarLista(contadores);

    return contador;
  }

  deletar(id: string): void {
    const contadores = this.listar().filter((contador) => contador.id !== id);
    this.salvarLista(contadores);
  }

  private salvarLista(contadores: Contador[]): void {
    localStorage.setItem(this.chave, JSON.stringify(contadores));
  }

  atualizacaoParcial(id: string, dados: PatchContadorRequest): Contador | null {
    const contadores = this.listar();

    const indice = contadores.findIndex((contador) => contador.id === id);

    if (indice === -1) {
      return null;
    }

    contadores[indice] = {
      ...contadores[indice],
      ...dados,
    };

    this.salvarLista(contadores);

    return contadores[indice];
  }

  resetContador(id: string) {
    const contadores = this.listar();

    const index = contadores.findIndex((contador) => contador.id === id);

    if (index === -1) return undefined;

    const contador = contadores[index];

    contador.valorAtual = contador.valorMinimo;
    contador.editadoEm = new Date().toISOString();

    this.salvarLista(contadores);

    return contador;
  }
}
