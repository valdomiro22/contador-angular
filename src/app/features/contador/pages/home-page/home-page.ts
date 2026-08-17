import { Component, inject, OnInit, signal } from '@angular/core';
import { ContadorService } from '../../contador.service';
import { ActivatedRoute } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { Contador } from '../../models/contador';
import { BotaoAdicionarComponent } from '../../components/botao-adicionar-component/botao-adicionar-component';
import { BotaoSubtrairComponent } from '../../components/botao-subtrair-component/botao-subtrair-component';
import { I } from '@angular/cdk/keycodes';
import { MenuOpcoes } from "../../components/menu-navegacao/menu-opcoes";

@Component({
  selector: 'app-home-page',
  imports: [BotaoAdicionarComponent, BotaoSubtrairComponent, MenuOpcoes],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage implements OnInit {
  private readonly contadorService = inject(ContadorService);
  private readonly route = inject(ActivatedRoute);
  private readonly dialog = inject(MatDialog);
  readonly contador = signal<Contador | null>(null);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      console.error('ID no contador não encontrado na rota');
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

  formatarValor(valor: number): string {
    let digitos = 4;

    if (this.contador()!.valorAtual > 9999 || this.contador()!.valorMaximo > 9999) {
      digitos = 6;
    }

    return valor.toString().padStart(digitos, '0');
  }

  incrementar(): void {
    const contadorAtual = this.contador();

    if (!contadorAtual) return;

    const contadorAtualizado = this.contadorService.incrementar(contadorAtual.id);

    if (!contadorAtualizado) return;

    this.contador.set(contadorAtualizado);
  }

  decrementar() {
    const contadorAtual = this.contador();

    if (!contadorAtual) return;

    const contadorAtualizado = this.contadorService.decrementar(contadorAtual.id);

    if (!contadorAtualizado) return;

    this.contador.set(contadorAtualizado);
  }
}
