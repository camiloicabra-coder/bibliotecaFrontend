// src/app/pages/loan-list/loan-list.ts
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoanService, Loan } from '../../services/loan';
import { BookService } from '../../services/book';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-loan-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './loan-list.html',
  styleUrls: ['./loan-list.css'],
})
export class LoanListComponent implements OnInit {
  private loanService = inject(LoanService);
  private bookService = inject(BookService);
  public router = inject(Router);

  loans: Loan[] = [];
  loading = false;
  error = '';

  // Campo para buscar préstamos por ID de miembro
  memberIdToSearch: number | null = null;

  selectedBook: Book | null = null;
  showBookModal = false;

  ngOnInit(): void {
    this.loadLoans();
  }

  // 🔹 Buscar préstamos por ID de miembro
  searchByMemberId() {
    if (!this.memberIdToSearch) {
      this.loadLoans();
      return;
    }

    this.loading = true;
    this.error = '';

    this.loanService.getByMemberId(this.memberIdToSearch).subscribe({
      next: (data) => {
        this.loans = data;
        if (this.loans.length === 0) {
          this.error = 'No se encontraron préstamos para este usuario.';
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al buscar préstamos', err);
        this.error = 'Error al buscar los préstamos.';
        this.loans = [];
        this.loading = false;
      },
    });
  }

  // 🔹 Resetear lista de préstamos
  resetLoans() {
    this.memberIdToSearch = null;
    this.loadLoans();
  }

  // 🔹 Cargar todos los préstamos
  loadLoans() {
    this.loading = true;
    this.loanService.getAll().subscribe({
      next: (data) => {
        this.loans = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al cargar préstamos', err);
        this.error = 'No se pudieron cargar los préstamos.';
        this.loading = false;
      },
    });
  }

  editLoan(id: number) {
    this.router.navigateByUrl(`/loans/${id}/edit`);
  }

  deleteLoan(id: number) {
    if (!confirm('¿Deseas eliminar este préstamo?')) return;
    this.loanService.delete(id).subscribe({
      next: () => this.loadLoans(),
      error: (err) => {
        console.error('Error al eliminar préstamo', err);
        this.error = 'No se pudo eliminar el préstamo.';
      },
    });
  }

  // 🔹 Mostrar modal con detalles del libro
  viewBookDetails(bookId: number) {
    this.bookService.getById(bookId).subscribe({
      next: (book) => {
        this.selectedBook = book;
        this.showBookModal = true;
      },
      error: (err) => {
        console.error('Error al obtener detalles del libro', err);
        alert('No se pudieron cargar los detalles del libro.');
      },
    });
  }

  // 🔹 Cerrar modal
  closeBookModal() {
    this.selectedBook = null;
    this.showBookModal = false;
  }
}
