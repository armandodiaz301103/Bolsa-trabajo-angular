import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { BuscarComponent } from './pages/buscar/buscar.component';
import { CarruselEmpresasComponent } from './components/carrusel-empresas/carrusel-empresas.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,RouterModule, CarruselEmpresasComponent, BuscarComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']

  
})
export class AppComponent {}
