import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-registro-e',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './registro-e.component.html',
  styleUrls: ['./registro-e.component.css']
})
export class RegistroEComponent {

  vacante = {
    empresa: '',
    puesto: '',
    categoria: '',
    ubicacion: '',
    salario: '',
    fechaLimite: '',
    descripcion: ''
  };

  constructor(private http: HttpClient) {}

  registrarVacante() {
    const formData = new FormData();

    for (const key in this.vacante) {
      formData.append(key, (this.vacante as any)[key]);
    }

    this.http.post<any>(
      'http://localhost/bolsa-trabajo-angular/bolsa-trabajo-angular/php/registrar_vacante.php',
      formData
    ).subscribe({
      next: (data) => {
        alert(data.message);

        if (data.success) {
          this.vacante = {
            empresa: '',
            puesto: '',
            categoria: '',
            ubicacion: '',
            salario: '',
            fechaLimite: '',
            descripcion: ''
          };
        }
      },
      error: (error) => {
        alert('❌ Error al registrar: ' + error.message);
        console.error(error);
      }
    });
  }
}
