import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { ContadorService } from '../../contador.service';
import { AppRoutePaths } from '../../../../core/routes/app-route-paths';

@Component({
  selector: 'app-adicionar-contador-page',
  imports: [ReactiveFormsModule],
  templateUrl: './adicionar-contador-page.html',
  styleUrl: './adicionar-contador-page.scss',
})
export class AdicionarContadorPage {
  private readonly formBuilder = inject(FormBuilder);
  private readonly contadorService = inject(ContadorService);
  private readonly router = inject(Router);

  formulario = new FormGroup({
    nome: new FormControl('', {
      nonNullable: true,
      validators: Validators.required,
    }),

    valorAtual: new FormControl(0, {
      nonNullable: true,
      validators: Validators.required,
    }),

    incremento: new FormControl(1, {
      nonNullable: true,
      validators: Validators.required,
    }),

    decremento: new FormControl(1, {
      nonNullable: true,
      validators: Validators.required,
    }),

    valorInicial: new FormControl(0, {
      nonNullable: true,
      validators: Validators.required,
    }),

    valorMinimo: new FormControl(0, {
      nonNullable: true,
      validators: Validators.required,
    }),

    valorMaximo: new FormControl<number | null>(null),

    meta: new FormControl<number | null>(null),
  });

  adicionar() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const postContador = this.formulario.getRawValue();
    this.contadorService.salvar(postContador);
    this.router.navigate([AppRoutePaths.listaContadores]);
  }
}
