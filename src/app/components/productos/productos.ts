import { Component, OnInit } from '@angular/core';
import { ProductoService } from '../../services/producto';
import { Producto } from '../../interfaces/producto';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './productos.html',
  styleUrl: './productos.scss'
})
export class Productos implements OnInit {
  productos: Producto[] = [];
  productosFiltrados: Producto[] = [];
  productosVisibles: Producto[] = [];
  categoriaSeleccionada = 'todas';
  busqueda = '';
  productosPorPagina = 12;
  paginaActual = 1;

  categorias: string[] = [];

  constructor(private productoService: ProductoService) {}

  ngOnInit() {
    this.productos = this.productoService.getProductos();
    this.categorias = this.productoService.getCategorias();
    this.filtrar();
  }

  seleccionarCategoria(categoria: string) {
    this.categoriaSeleccionada = categoria;
    this.paginaActual = 1;
    this.filtrar();
  }

  filtrar() {
    this.productosFiltrados = this.productos.filter(p => {
      const coincideCategoria = this.categoriaSeleccionada === 'todas' ||
        p.categoria.toLowerCase() === this.categoriaSeleccionada.toLowerCase();
      const coincideBusqueda = !this.busqueda ||
        p.nombre.toLowerCase().includes(this.busqueda.toLowerCase()) ||
        p.descripcion.toLowerCase().includes(this.busqueda.toLowerCase());
      return coincideCategoria && coincideBusqueda;
    });
    this.actualizarVisibles();
  }

  actualizarVisibles() {
    const fin = this.paginaActual * this.productosPorPagina;
    this.productosVisibles = this.productosFiltrados.slice(0, fin);
  }

  cargarMas() {
    this.paginaActual++;
    this.actualizarVisibles();
  }

  get hayMas(): boolean {
    return this.productosVisibles.length < this.productosFiltrados.length;
  }

  agregarAlCarrito(producto: Producto) {
    Swal.fire({
      title: 'Producto disponible',
      text: `${producto.nombre} — $${producto.precio} MXN`,
      icon: 'success',
      timer: 1800,
      showConfirmButton: false,
      toast: true,
      position: 'top-end',
      timerProgressBar: true,
      background: 'rgba(255,255,255,0.95)',
      backdrop: false
    }).then(() => {
      Swal.fire({
        title: '¿Comprar por WhatsApp?',
        html: `<p style="color:#666;font-size:14px">Te conectamos directo con nosotros para apartar <strong>${producto.nombre}</strong></p>`,
        showDenyButton: true,
        confirmButtonText: '<i class="bi bi-whatsapp"></i> Enviar mensaje',
        denyButtonText: 'Cancelar',
        confirmButtonColor: '#25D366',
        customClass: { popup: 'swal-apple' }
      }).then((result) => {
        if (result.isConfirmed) {
          const msg = encodeURIComponent(`Hola, me interesa: ${producto.nombre} ($${producto.precio} MXN)`);
          window.open(`https://wa.me/5215533153307?text=${msg}`, '_blank');
        }
      });
    });
  }

  onImageError(event: Event) {
    (event.target as HTMLImageElement).src = 'https://picsum.photos/400/300?random=' + Math.random();
  }
}
