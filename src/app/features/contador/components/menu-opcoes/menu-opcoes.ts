import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Contador } from '../../models/contador';
import { ContadorService } from '../../contador.service';

@Component({
  selector: 'app-menu-opcoes',
  imports: [RouterLink],
  templateUrl: './menu-opcoes.html',
  styleUrls: ['./menu-opcoes.scss'],
})
export class MenuOpcoes implements OnInit {
  readonly contador = signal<Contador | null>(null);
  private readonly route = inject(ActivatedRoute);
  private readonly contadorService = inject(ContadorService);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      console.error('ID do contador não encontrado na rota');
      return;
    }

    this.buscarContador(id);
  }

  buscarContador(id: string) {
    const contadorEncontrado = this.contadorService.buscarPorId(id);

    if (!contadorEncontrado) {
      console.error('Contador não encontrado');
      return;
    }

    this.contador.set(contadorEncontrado);
  }
}
