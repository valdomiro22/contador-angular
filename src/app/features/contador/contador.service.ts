import { Injectable } from '@angular/core';
import { Contador } from './models/contador';
import { PutContadorRequest } from './models/post-contador-request';
import { putRequestParaContador, postRequestParaContador } from './mappers/contador-mapper';
import { PostContadorRequest } from './models/put-contador-request copy';

@Injectable({
  providedIn: 'root',
})
export class ContadorService {
  private readonly chave = 'contador';

  listar(): Contador[] {
    const dados = localStorage.getItem(this.chave);
    return dados ? JSON.parse(dados) : [];
  }

  salvar(request: PostContadorRequest): void {
    const contadores = this.listar();
    const contador = postRequestParaContador(request);  // Converte o postRequest para Contador
    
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
    contadores[index] = putRequestParaContador(request, contadorAtual);  // Converte o putRequest para contador
    this.salvarLista(contadores);
  }

  deletar(id: string): void {
    const contadores = this.listar().filter((contador) => contador.id !== id);
    this.salvarLista(contadores);
  }

  private salvarLista(contadores: Contador[]): void {
    localStorage.setItem(this.chave, JSON.stringify(contadores));
  }
}
