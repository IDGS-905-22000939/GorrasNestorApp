import { Injectable, Service } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ICategoria } from '../interfaces/categoria';

@Injectable({
  providedIn: 'root'
})
export class CategoriasService {
  private endPoint: string = environment.endPoint;
  private apiUrl: string = this.endPoint + "Categorias/";

  constructor(private http: HttpClient) {}

  getList(): Observable<ICategoria[]>{
    return this.http.get<ICategoria[]>(`${this.apiUrl}ListaCategorias`);
  }

  add(request: ICategoria): Observable<ICategoria[]>{
    return this.http.post<ICategoria[]>(`${this.apiUrl}AgregarCategoria`, request);
  }

  update(request: ICategoria): Observable<void>{
    return this.http.put<void>(`${this.apiUrl}ModificarCategoria/${request.idCategoria}`, request);
  }

  delete(idCategoria: number): Observable<void>{
    return this.http.delete<void>(`${this.apiUrl}EliminarCategoria/${idCategoria}`);
  }
}
