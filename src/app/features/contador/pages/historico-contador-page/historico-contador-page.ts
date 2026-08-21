import { Component, inject, signal } from '@angular/core';
import { ItemMovimentacaoComponent } from "../../components/item-movimentacao-component/item-movimentacao-component";
import { MovimentacaoService } from '../../../movimentacao/services/movimentacao.service';
import { Movimentacao } from '../../../movimentacao/models/movimentacao';
import { MenuOpcoes } from "../../components/menu-navegacao/menu-opcoes";

@Component({
  selector: 'app-historico-contador-page',
  imports: [ItemMovimentacaoComponent, MenuOpcoes],
  templateUrl: './historico-contador-page.html',
  styleUrl: './historico-contador-page.scss',
})
export class HistoricoContadorPage {
  private readonly movimentacaoService = inject(MovimentacaoService);
  readonly listaMovimentacoes = signal<Movimentacao[]>([]);

  ngOnInit(): void {
    const contadoresRecebidos = this.movimentacaoService.listar();
    this.listaMovimentacoes.set(contadoresRecebidos);
  }
}
