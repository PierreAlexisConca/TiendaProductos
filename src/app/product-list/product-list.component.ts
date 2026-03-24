import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule], // 🔴 IMPORTANTE
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent {

  @Input() productos: any[] = [];
  @Output() eliminarProducto = new EventEmitter<number>();

  eliminar(index: number) {
    this.eliminarProducto.emit(index);
  }

}