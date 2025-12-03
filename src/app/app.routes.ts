import { Routes } from '@angular/router';

import { InicioComponent } from './pages/inicio/inicio.component';
import { BuscarComponent } from './pages/buscar/buscar.component';
import { RegistroEComponent } from './pages/registro-e/registro-e.component';
import { RegistroCComponent } from './pages/registro-c/registro-c.component';

export const routes: Routes = [
  { path: '', component: InicioComponent },
  { path: 'buscar', component: BuscarComponent },
  { path: 'registro-empleo', component: RegistroEComponent },
  { path: 'registro-candidato', component: RegistroCComponent },

  
  { path: '**', redirectTo: '' }
];
