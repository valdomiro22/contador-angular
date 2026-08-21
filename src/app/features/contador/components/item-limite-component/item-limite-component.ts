import { Component, input } from '@angular/core';

@Component({
  selector: 'app-item-limite-component',
  imports: [],
  templateUrl: './item-limite-component.html',
  styleUrl: './item-limite-component.scss',
})
export class ItemLimiteComponent {
  readonly nome = input.required<string | number | null>();
  readonly valor = input.required<string | number | null>();
  readonly comBackground = input<boolean>(false);
}
