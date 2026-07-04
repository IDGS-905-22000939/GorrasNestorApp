import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IProducto } from '../../interfaces/producto';
import { ICategoria } from '../../interfaces/categoria';

@Component({
  selector: 'app-buscador',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './buscador.html',
  styleUrl: './buscador.css',
})

export class Buscador {
  @Input() categorias: ICategoria[] = [];
  @Output() buscar = new EventEmitter<string>();
  @Output() filtrarCategoria = new EventEmitter<number | null>();

  searchTerm: string = '';

  onBuscar(): void {
    this.buscar.emit(this.searchTerm);
  }

  onFiltrarCategoria(idCategoria: number | null): void {
    this.filtrarCategoria.emit(idCategoria);
  }
}
