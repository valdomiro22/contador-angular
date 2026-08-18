import { Routes } from '@angular/router';
import { AppRoutePaths } from '../../core/routes/app-route-paths';

export const CONTADOR_ROUTES: Routes = [
  {
    path: AppRoutePaths.listaContadores,
    loadComponent: () =>
      import('./pages/listar-contador-page/listar-contador-page').then(
        (m) => m.ListarContadorPage,
      ),
    title: 'Contadores',
  },

  // Deve ficar antes de ":id"
  {
    path: AppRoutePaths.adicionarContador,
    loadComponent: () =>
      import('./pages/adicionar-contador-page/adicionar-contador-page').then(
        (m) => m.AdicionarContadorPage,
      ),
    title: 'Adicionar contador',
  },

  {
    path: AppRoutePaths.editarContador,
    loadComponent: () =>
      import('./pages/editar-contador-page/editar-contador-page').then((m) => m.EditarContadorPage),
    title: 'Editar contador',
  },
  {
    path: AppRoutePaths.configuracoesContador,
    loadComponent: () =>
      import('./pages/configuracoes-contador-page/configuracoes-contador-page').then(
        (m) => m.ConfiguracoesContadorPage,
      ),
    title: 'Configurações',
  },
  {
    path: AppRoutePaths.detalhesContador,
    loadComponent: () =>
      import('./pages/detalhes-contador-page/detalhes-contador-page').then(
        (m) => m.DetalhesContadorPage,
      ),
    title: 'Detalhes',
  },
  // {
  //   path: AppRoutePaths.historicoContador,
  //   loadComponent: () =>
  //     import('./pages/historico-movimentacoes/historico-movimentacoes').then(
  //       (m) => m.HistoricoMovimentacoes,
  //     ),
  //   title: 'Histórico',
  // },

  // A rota dinâmica deve ficar depois das rotas específicas
  {
    path: AppRoutePaths.home,
    loadComponent: () => import('./pages/home-page/home-page').then((m) => m.HomePage),
    title: 'Contador',
  },

  {
    path: '**',
    redirectTo: '',
  },
];
