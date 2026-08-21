import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { ItemMovimentacaoComponent } from '../../components/item-movimentacao-component/item-movimentacao-component';
import { MovimentacaoService } from '../../../movimentacao/movimentacao.service';
import { Movimentacao } from '../../../movimentacao/models/movimentacao';
import { MenuOpcoes } from '../../components/menu-navegacao/menu-opcoes';

@Component({
  selector: 'app-historico-contador-page',
  imports: [
    ItemMovimentacaoComponent,
    MenuOpcoes,
  ],
  templateUrl: './historico-contador-page.html',
  styleUrl: './historico-contador-page.scss',
})
export class HistoricoContadorPage {

  private readonly movimentacaoService = inject(MovimentacaoService);
  private readonly route = inject(ActivatedRoute);

  readonly listaMovimentacoes = signal<Movimentacao[]>([]);

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      console.error('ID do contador não encontrado na rota');
      return;
    }

    const movimentacoes =
      this.movimentacaoService.listarMovimentacoesDoContador(id);

    this.listaMovimentacoes.set(movimentacoes);
  }
}