import { Component } from '@angular/core';
import { ProductFormComponent } from './product-form/product-form.component';
import { ProductListComponent } from './product-list/product-list.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductFormComponent, ProductListComponent, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  productos: any[] = [];

  agregarProducto(producto: any) {
    this.productos.push(producto);
    alert('Producto agregado ✅');
  }

  eliminarProducto(index: number) {
    this.productos.splice(index, 1);
  }

}