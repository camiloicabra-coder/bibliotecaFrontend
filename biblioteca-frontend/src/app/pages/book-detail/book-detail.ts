import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { BookService } from '../../services/book';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-book-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book-detail.html',
  styleUrls: ['./book-detail.css'],
})
export class BookDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private bookService = inject(BookService);
  public router = inject(Router);

  book?: Book | null = null;
  loading = true;
  error = '';

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = idParam ? Number(idParam) : NaN;
    if (!id || isNaN(id)) {
      this.error = 'ID de libro inválido';
      this.loading = false;
      return;
    }

    this.bookService.getById(id).subscribe({
      next: (b) => {
        this.book = b;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error cargando libro', err);
        this.error = 'No se pudo cargar la información del libro.';
        this.loading = false;
      }
    });
  }

  goToLoanCreation() {
    if (!this.book?.id) return;
    // navegar a la pantalla de crear préstamo y pasar bookId por query param
    this.router.navigate(['/loans/new'], { queryParams: { bookId: this.book.id } });
  }
}
