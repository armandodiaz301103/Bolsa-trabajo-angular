import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

interface Empresa {
  nombre: string;
  logo: string;
}

@Component({
  selector: 'app-carrusel-empresas',
  standalone: true,
  imports: [NgFor],
  templateUrl: './carrusel-empresas.component.html',
  styleUrls: ['./carrusel-empresas.component.css']
})
export class CarruselEmpresasComponent {
  empresas: Empresa[] = [
    { nombre: 'Bayer', logo: 'Bayer.png' },
    { nombre: 'Empresa 2', logo: 'celfimex.png' },
    { nombre: 'Empresa 3', logo: 'tysa.png' },
  ];
}
