import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookService } from '../../services/book';
import { Book } from '../../models/book.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './book-list.html',
  styleUrls: ['./book-list.css'],
})
export class BookListComponent implements OnInit {
  private bookService = inject(BookService);
  books: Book[] = [];
  loading = false;
  error = '';

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.loading = true;
    this.error = '';
    this.bookService.getAll().subscribe({
      next: (data) => {
        console.log('✅ Libros recibidos:', data);
        this.books = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al cargar libros', err);
        this.error = 'No se pudieron cargar los libros.';
        this.loading = false;
      },
    });
  }
}
