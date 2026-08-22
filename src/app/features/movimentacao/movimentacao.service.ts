import { Injectable } from '@angular/core';
import { Movimentacao } from './models/movimentacao';
import { PostMovimentacaoRequest } from './models/post-movimentacao';

@Injectable({
  providedIn: 'root',
})
export class MovimentacaoService {
  private readonly chave = 'movimentacao';

  listar(): Movimentacao[] {
    const dados = localStorage.getItem(this.chave);
    return dados ? JSON.parse(dados) : [];
  }

  listarMovimentacoesDoContador(contadorId: string): Movimentacao[] {
    const dados = localStorage.getItem(this.chave);

    if (!dados) {
      return [];
    }

    const movimentacoes: Movimentacao[] = JSON.parse(dados);
    return movimentacoes.filter((movimentacao) => movimentacao.contadorId === contadorId).reverse();
  }

  salvar(postMovimentacao: PostMovimentacaoRequest) {
    const movimentacoes = this.listar();

    const movimentacao: Movimentacao = {
      id: crypto.randomUUID(),
      ...postMovimentacao,
      criadoEm: new Date().toISOString(),
    };

    movimentacoes.push(movimentacao);
    this.salvarLista(movimentacoes);
  }

  salvarLista(movimentacoes: Movimentacao[]) {
    localStorage.setItem(this.chave, JSON.stringify(movimentacoes));
  }
}
