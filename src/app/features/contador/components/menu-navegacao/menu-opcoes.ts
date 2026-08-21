import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';

import { Contador } from '../../models/contador';
import { ContadorService } from '../../contador.service';
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'app-menu-navegacao',
  imports: [
    RouterLink,
    RouterLinkActive,
    MatIcon
],
  templateUrl: './menu-navegacao.html',
  styleUrls: ['./menu-navegacao.scss'],
})
export class MenuOpcoes implements OnInit {

  readonly contador = signal<Contador | null>(null);

  private readonly route = inject(ActivatedRoute);
  private readonly contadorService = inject(ContadorService);
  menuAberto = signal(false);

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

  alternarMenu(): void {
    this.menuAberto.update(valor => !valor);
  }

  fecharMenu(): void {
    this.menuAberto.set(false);
  }

}