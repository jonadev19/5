import { Routes } from '@angular/router';
import { ListaEstadosComponent } from './components/lista-estados/lista-estados';

export const routes: Routes = [
  { path: 'lista-estados', component: ListaEstadosComponent  },
  { path: '**', redirectTo: 'lista-estados'}
];
