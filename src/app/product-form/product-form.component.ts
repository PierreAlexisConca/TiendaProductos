import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [FormsModule], // 🔴 CLAVE
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent {

  @Output() agregarProducto = new EventEmitter<any>();

  producto = {
    nombre: '',
    precio: 0,
    descripcion: '',
    categoria: '',
    cantidad: 0
  };

  agregar() {
    this.agregarProducto.emit({ ...this.producto });

    this.producto = {
      nombre: '',
      precio: 0,
      descripcion: '',
      categoria: '',
      cantidad: 0
    };
  }

}