import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContadorService } from '../../contador.service';
import { Contador } from '../../models/contador';
import { ItemContadorComponent } from "../../components/item-contador-component/item-contador-component";

@Component({
  selector: 'app-listar-contador-page',
  imports: [RouterLink, ItemContadorComponent],
  templateUrl: './listar-contador-page.html',
  styleUrl: './listar-contador-page.scss',
})
export class ListarContadorPage implements OnInit {
  private readonly contadorService = inject(ContadorService);
  readonly listaContadores = signal<Contador[]>([]);

  ngOnInit(): void {
    const contadoresRecebidos = this.contadorService.listar().reverse();
    this.listaContadores.set(contadoresRecebidos);
  }

  removerDaListaDaUI(id: string) {
    this.listaContadores.update((listaCt) => listaCt.filter((ct) => ct.id !== id));
  }
}
