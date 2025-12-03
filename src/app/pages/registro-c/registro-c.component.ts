import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registro-c',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './registro-c.component.html',
  styleUrls: ['./registro-c.component.css']
})
export class RegistroCComponent {

  constructor(private http: HttpClient, private router: Router) {}

  candidato = {
    nombre: '',
    email: '',
    telefono: '',
    categoria: '',
    fechaDisponibilidad: '',
    descripcion: ''
  };

  resetForm() {
    this.candidato = {
      nombre: '',
      email: '',
      telefono: '',
      categoria: '',
      fechaDisponibilidad: '',
      descripcion: ''
    };
  }

  registrarCandidato() {
    const formData = new FormData();

    for (const key in this.candidato) {
      formData.append(key, (this.candidato as any)[key]);
    }

    const urlAPI =
      'http://localhost/bolsa-trabajo-angular/bolsa-trabajo-angular/php/registrar_candidato.php';

    this.http.post(urlAPI, formData, { responseType: 'text' }).subscribe({
      next: (response) => {
        let data: any;

        try {
          data = JSON.parse(response);
        } catch {
          alert('❌ El servidor devolvió algo que NO es JSON:\n' + response);
          return;
        }

        alert(data.message);

        if (data.success) {
          this.resetForm();
        }
      },
      error: (error) => {
        alert('❌ Error al registrar: ' + error.message);
        console.error(error);
      }
    });
  }

  volverInicio() {
    this.router.navigate(['/']);
  }
}
