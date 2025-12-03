import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';   
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-buscar',
  standalone: true,           
  imports: [FormsModule, CommonModule],   
  templateUrl: './buscar.component.html',
  styleUrls: ['./buscar.component.css']
})
export class BuscarComponent {
  // tu código...
  busqueda = {
    puesto: '',
    categoria: '',
    ciudad: '',
  };

  vacantes: any[] = [];
  busquedaRealizada = false;
  mensajeResultado = '';

  constructor(private http: HttpClient) {}

  buscarVacantes() {
    this.busquedaRealizada = true;
    this.mensajeResultado = 'Buscando...';
    this.vacantes = [];

    const formData = new FormData();
    formData.append('busqueda', this.busqueda.puesto);

    const urlAPI ='http://localhost/bolsa-trabajo-angular/bolsa-trabajo-angular/php/buscar_vacantes.php';


    this.http.post<any>(urlAPI, formData).subscribe({
      next: (data) => {
        if (data.success) {
          this.vacantes = data.data;
          this.mensajeResultado = '';
        } else {
          this.vacantes = [];
          this.mensajeResultado = data.message;
        }
      },
      error: () => {
        this.mensajeResultado = '❌ Error de conexión o servidor al buscar vacantes.';
        this.vacantes = [];
      }
    });
  }
}
