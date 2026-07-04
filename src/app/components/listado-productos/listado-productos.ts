import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IProducto } from '../../interfaces/producto';
import { ProductosService } from '../../services/productos-service';
import { Buscador } from '../buscador/buscador';
import { ICategoria } from '../../interfaces/categoria';
import { CategoriasService } from '../../services/categorias-service';

@Component({
  selector: 'app-listado-productos',
  standalone: true,
  imports: [CommonModule, FormsModule, Buscador],
  templateUrl: './listado-productos.html',
  styleUrl: './listado-productos.css',
})

export class ListadoProductos implements OnInit {
  listaProductos: IProducto[] = [];
  filteredProductos: IProducto[] = [];
  categorias: ICategoria[] = [];
  isResultLoaded: boolean = false;

  searchTerm: string = '';
  selectedCategoria: number | null = null;

  constructor(
    private productosService: ProductosService,
    private categoriaService: CategoriasService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarProductos();
    this.cargarCategorias();
  }

  cargarProductos(): void {
    this.isResultLoaded = false;
    this.productosService.getList().subscribe({
      next: (response: IProducto[]) => {
        this.listaProductos = response;
        this.filteredProductos = [...this.listaProductos];
        this.isResultLoaded = true;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Error al cargar los productos:', err);
        this.isResultLoaded = true;
        this.cdr.markForCheck();
      }
    });
  }

  cargarCategorias(): void {
    this.categoriaService.getList().subscribe((data) => {
      this.categorias = data;
      this.cdr.markForCheck();
    });
  }

  onBuscar(termino: string): void {
    this.searchTerm = termino;
    this.aplicarFiltro();
  }

  onFiltrarCategoria(idCategoria: number | null): void{
    this.selectedCategoria = idCategoria;
    this.aplicarFiltro();
  }

  aplicarFiltro(): void {
    let temp = [...this.listaProductos];

    if (this.searchTerm) {
      temp = temp.filter(p => p.nombre.toLowerCase().includes(this.searchTerm.toLowerCase()));
    }

    if (this.selectedCategoria !== null) {
      temp = temp.filter(p => p.idCategoria === this.selectedCategoria);
    }

    this.filteredProductos = temp;
  }
}
