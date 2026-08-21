import { Component, inject, input } from '@angular/core';
import { Movimentacao } from '../../../movimentacao/models/movimentacao';
import { DatePipe } from '@angular/common';
import { TipoMovimentacao } from '../../../movimentacao/models/tipo-movimentacao';

@Component({
  selector: 'app-item-movimentacao-component',
  imports: [DatePipe],
  templateUrl: './item-movimentacao-component.html',
  styleUrl: './item-movimentacao-component.scss',
})
export class ItemMovimentacaoComponent {
  readonly movimentacao = input.required<Movimentacao>();
  protected readonly TipoMovimentacao = TipoMovimentacao;
}
