import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-contacto',
  imports: [FormsModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.scss'
})
export class Contacto {
  nombre = '';
  mensaje = '';

  enviarWhatsApp() {
    if (!this.nombre.trim() || !this.mensaje.trim()) {
      Swal.fire({ icon: 'warning', title: 'Completa todos los campos', timer: 1500, showConfirmButton: false });
      return;
    }
    const msg = encodeURIComponent(`Hola, soy ${this.nombre}. ${this.mensaje}`);
    window.open(`https://wa.me/5215533153307?text=${msg}`, '_blank');
    this.nombre = '';
    this.mensaje = '';
  }
}
