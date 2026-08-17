import { Component, input, output } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-botao-adicionar-component',
  imports: [MatIcon],
  templateUrl: './botao-adicionar-component.html',
  styleUrl: './botao-adicionar-component.scss',
})
export class BotaoAdicionarComponent {
  readonly clicou = output();
  readonly isPrincipal = input.required<boolean>();
  readonly efeitoAoClicar = input.required<boolean>();
}
