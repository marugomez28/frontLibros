import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { LibroService } from '../../services/libro.service';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-libro-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './libro-list.html'
})
export class LibroList implements OnInit {

 libros: any[] = [];
filtro: string = '';
cargando = true;


  constructor(
    private libroService: LibroService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarLibros();
  }

  cargarLibros() {
    this.cargando = true;
    this.libroService.getLibros().subscribe({
      next: (data) => {
        this.libros = data;
        this.cargando = false;
      },
      error: () => this.cargando = false
    });
  }

  get librosFiltrados() {
    return this.libros.filter(l =>
      l.autor.toLowerCase().includes(this.filtro.toLowerCase())
    );
  }

  editar(id: number) {
    this.router.navigate(['libros/editar', id]);
  }

  eliminar(id: number) {
    if (!confirm('¿Eliminar libro?')) return;

    this.libroService.deleteLibro(id).subscribe(() => {
      this.cargarLibros();
    });
  }

  trackId(index: number, libro: any) {
    return libro.id;
  }
}
