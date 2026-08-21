import { Component, inject, OnInit, signal } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { ContadorService } from '../../contador.service';
import { ActivatedRoute } from '@angular/router';
import { Contador } from '../../models/contador';
import { CardDetalhesComponent } from '../../components/card-detalhes-component/card-detalhes-component';
import { MenuOpcoes } from '../../components/menu-navegacao/menu-opcoes';

@Component({
  selector: 'app-detalhes-contador-page',
  imports: [CardDetalhesComponent, MatIcon, MenuOpcoes],
  templateUrl: './detalhes-contador-page.html',
  styleUrl: './detalhes-contador-page.scss',
})
export class DetalhesContadorPage implements OnInit {
  private readonly contadorService = inject(ContadorService);
  private readonly route = inject(ActivatedRoute);
  readonly contador = signal<Contador | null>(null);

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
