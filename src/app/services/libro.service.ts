import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Libro {
  id?: number;
  nombre: string;
  autor: string;
  costo: number;
  descripcion: string;
  fechaPublicacion: string;
  numeroEjemplares: number;
}

@Injectable({ providedIn: 'root' })
export class LibroService {
  private url = 'http://localhost:8080/api/libros';
  constructor(private http: HttpClient) {}

  getLibros(): Observable<Libro[]> { return this.http.get<Libro[]>(this.url); }
  getLibro(id: number): Observable<Libro> { return this.http.get<Libro>(`${this.url}/${id}`); }
  saveLibro(libro: Libro): Observable<Libro> { return this.http.post<Libro>(this.url, libro); }
  updateLibro(id: number, libro: Libro): Observable<Libro> { return this.http.put<Libro>(`${this.url}/${id}`, libro); }
  deleteLibro(id: number): Observable<any> { return this.http.delete(`${this.url}/${id}`); }
}