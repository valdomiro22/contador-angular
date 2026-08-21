import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';

import { Contador } from '../../models/contador';
import { ContadorService } from '../../contador.service';

@Component({
  selector: 'app-menu-navegacao',
  imports: [
    RouterLink,
    RouterLinkActive,
  ],
  templateUrl: './menu-navegacao.html',
  styleUrls: ['./menu-navegacao.scss'],
})
export class MenuOpcoes implements OnInit {

  readonly contador = signal<Contador | null>(null);

  private readonly route = inject(ActivatedRoute);
  private readonly contadorService = inject(ContadorService);

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {

      const id = params.get('id');

      if (!id) {
        console.error('ID do contador não encontrado na rota');
        this.contador.set(null);
        return;
      }

      this.buscarContador(id);
    });
  }

  private buscarContador(id: string): void {

    const contadorEncontrado =
      this.contadorService.buscarPorId(id);

    if (!contadorEncontrado) {
      console.error('Contador não encontrado');
      this.contador.set(null);
      return;
    }

    this.contador.set(contadorEncontrado);
  }
}