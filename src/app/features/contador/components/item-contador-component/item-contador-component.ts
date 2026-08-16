import { Component, input } from '@angular/core';
import { Contador } from '../../models/contador';

@Component({
  selector: 'app-item-contador-component',
  imports: [],
  templateUrl: './item-contador-component.html',
  styleUrl: './item-contador-component.scss',
})
export class ItemContadorComponent {
  contador = input.required<Contador>();
}
