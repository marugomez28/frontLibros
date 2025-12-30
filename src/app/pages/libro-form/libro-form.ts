import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { LibroService, Libro } from '../../services/libro.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  selector: 'app-libro-form',
  templateUrl: './libro-form.html'
})
export class LibroForm implements OnInit {

  libro: Libro = {
    nombre: '',
    autor: '',
    descripcion: '',
    fechaPublicacion: '',
    numeroEjemplares: 0,
    costo: 0
  };

  id?: number;

  constructor(
    private libroService: LibroService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    if (this.id) {
      this.libroService.getLibro(this.id).subscribe(data => {
        this.libro = data;
      });
    }
  }

  guardar() {
    if (this.id) {
      this.libroService.updateLibro(this.id, this.libro)
        .subscribe(() => this.router.navigate(['/']));
    } else {
      this.libroService.saveLibro(this.libro)
        .subscribe(() => this.router.navigate(['/']));
    }
  }
}
