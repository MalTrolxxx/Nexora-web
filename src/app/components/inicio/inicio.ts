import { Component } from '@angular/core';

@Component({
  selector: 'app-inicio',
  imports: [],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss'
})
export class Inicio {
  scrollToProductos() {
    document.getElementById('productos')?.scrollIntoView({ behavior: 'smooth' });
  }
}
