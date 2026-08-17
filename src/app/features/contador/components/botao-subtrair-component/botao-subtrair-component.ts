import { Component, input, output } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-botao-subtrair-component',
  imports: [MatIcon],
  templateUrl: './botao-subtrair-component.html',
  styleUrl: './botao-subtrair-component.scss',
})
export class BotaoSubtrairComponent {
  readonly clicou = output();
  readonly isPrincipal = input.required<boolean>();
  readonly efeitoAoClicar = input.required<boolean>();
}
