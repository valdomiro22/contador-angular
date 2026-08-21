import { Component, inject, OnInit, signal } from '@angular/core';
import { ContadorService } from '../../contador.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { Contador } from '../../models/contador';
import { BotaoAdicionarComponent } from '../../components/botao-adicionar-component/botao-adicionar-component';
import { BotaoSubtrairComponent } from '../../components/botao-subtrair-component/botao-subtrair-component';
import { I } from '@angular/cdk/keycodes';
import { MenuOpcoes } from "../../components/menu-navegacao/menu-opcoes";
import { MatIcon } from '@angular/material/icon';
import { AlertDialog } from '../../components/alert-dialog/alert-dialog';
import { ItemLimiteComponent } from '../../components/item-limite-component/item-limite-component';

@Component({
  selector: 'app-home-page',
  imports: [
    BotaoAdicionarComponent,
    BotaoSubtrairComponent,
    MenuOpcoes,
    MatIcon,
    RouterLink,
    ItemLimiteComponent,
  ],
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

  abrirAlerta(): void {
    const dialogRef = this.dialog.open(AlertDialog);

    dialogRef.afterClosed().subscribe((confirmou) => {
      if (confirmou) {
        this.resetContador();
      }
    });
  }

  resetContador() {
    const contadorAtual = this.contador();

    if (!contadorAtual) return;

    const contadorAtualizado = this.contadorService.resetContador(contadorAtual.id);

    if (!contadorAtualizado) return;

    this.contador.set(contadorAtualizado);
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
    if (valor >= 0) {
      return valor.toString().padStart(5, '0');
    } else {
      return valor.toString();
    }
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
