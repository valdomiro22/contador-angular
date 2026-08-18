import { Component, inject, OnInit, signal } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ContadorService } from '../../contador.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Contador } from '../../models/contador';
import { ItemConfiguracao } from '../../components/item-configuracao/item-configuracao';
import { MenuOpcoes } from '../../components/menu-navegacao/menu-opcoes';
import { AlertDialog } from '../../components/alert-dialog/alert-dialog';
import { InserirValorDialog } from '../../components/inserir-valor-dialog/inserir-valor-dialog';
import { AppRoutePaths } from '../../../../core/routes/app-route-paths';

@Component({
  selector: 'app-configuracoes-contador-page',
  imports: [ItemConfiguracao, MenuOpcoes],
  templateUrl: './configuracoes-contador-page.html',
  styleUrl: './configuracoes-contador-page.scss',
})
export class ConfiguracoesContadorPage implements OnInit {
  private readonly dialog = inject(MatDialog);
  private readonly contadorService = inject(ContadorService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly contador = signal<Contador | null>(null);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      console.error('ID do contador não encontrado na rota');
      return;
    }

    this.buscarContador(id);
  }

  private buscarContador(id: string): void {
    const contadorEncontrado = this.contadorService.buscarPorId(id);

    if (!contadorEncontrado) {
      console.error('Contador não encontrado');
      return;
    }

    this.contador.set(contadorEncontrado);
  }

  abrirAlerta(): void {
    const dialogRef = this.dialog.open(AlertDialog);

    dialogRef.afterClosed().subscribe((confirmou) => {
      if (confirmou) {
        this.deletar();
      }
    });
  }

  abrirDialogMeta(campo: string, titulo: string, valorAtual: string | number): void {
    const dialogRef = this.dialog.open(InserirValorDialog, {
      width: '400px',
      height: '250px',
      data: { campo, titulo, valorAtual },
    });

    dialogRef.afterClosed().subscribe((valor) => {
      if (valor === undefined || valor === null || valor === '') {
        return;
      }

      if (campo === 'nome') {
        this.atualizarNome(String(valor));
      }

      if (campo === 'valor-atual') {
        this.atualizarValorAtual(Number(valor));
      }

      if (campo === 'valor-minimo') {
        this.atualizarValorMinimo(Number(valor));
      }

      if (campo === 'valor-maximo') {
        this.atualizarValorMaximo(Number(valor));
      }

      if (campo === 'meta') {
        this.atualizarValorMeta(Number(valor));
      }

      if (campo === 'incremento') {
        this.atualizarIncremento(Number(valor));
      }

      if (campo === 'decremento') {
        this.atualizarDecremento(Number(valor));
      }
    });
  }

  private atualizarNome(nome: string): void {
    this.atualizarContador({ nome });
  }

  private atualizarValorAtual(valorAtual: number): void {
    this.atualizarContador({ valorAtual });
  }

  private atualizarValorMinimo(valorMinimo: number): void {
    this.atualizarContador({ valorMinimo });
  }

  private atualizarValorMaximo(valorMaximo: number): void {
    this.atualizarContador({ valorMaximo });
  }

  private atualizarValorMeta(meta: number): void {
    this.atualizarContador({ meta });
  }

  private atualizarIncremento(incremento: number): void {
    this.atualizarContador({ incremento });
  }

  private atualizarDecremento(decremento: number): void {
    this.atualizarContador({ decremento });
  }

  atualizarOperacaoPrincipal(subtracaoComoPrincipal: boolean): void {
    this.atualizarContador({ subtracaoComoPrincipal });
  }

  mostrarBotaoReset(mostrarBotaoReset: boolean): void {
    this.atualizarContador({ mostrarBotaoReset });
  }

  mostrarBotaoEditar(mostrarBotaoEditar: boolean): void {
    this.atualizarContador({ mostrarBotaoEditar });
  }

  mostrarBotaoLimites(mostrarLimites: boolean): void {
    this.atualizarContador({ mostrarLimites });
  }

  confirmarAntesResetar(confirmarAntesResetar: boolean): void {
    this.atualizarContador({ confirmarAntesResetar });
  }

  efeitoAoClicar(efeitoVisualAoClicar: boolean): void {
    this.atualizarContador({ efeitoVisualAoClicar });
  }

  displayComBackground(displayComBackground: boolean): void {
    this.atualizarContador({ displayComBackground });
  }

  deletar(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      console.error('ID do contador não encontrado na rota');
      return;
    }

    this.contadorService.deletar(this.contador()!.id);
    this.router.navigate([AppRoutePaths.listaContadores]);
  }

  private atualizarContador(dados: Partial<Contador>): void {
    const id = this.contador()?.id;

    if (!id) return;

    const atualizado = this.contadorService.atualizacaoParcial(id, dados);

    if (!atualizado) return;

    this.contador.set(atualizado);
  }

  protected readonly console = console;
}
