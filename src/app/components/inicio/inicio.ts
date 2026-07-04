import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { IProducto } from '../../interfaces/producto';
import { ProductosService } from '../../services/productos-service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio implements OnInit {
  productosDestacados: IProducto[] = [];

  constructor(
    private productosService: ProductosService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.productosService.getList().subscribe((data) => {
      this.productosDestacados = data.slice(0, 3);
      this.cdr.markForCheck();
    });
  }
}
