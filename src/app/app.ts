import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { Inicio } from './components/inicio/inicio';
import { Productos } from './components/productos/productos';
import { Contacto } from './components/contacto/contacto';
import { Acerca } from './components/acerca/acerca';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Inicio, Productos, Contacto, Acerca, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
