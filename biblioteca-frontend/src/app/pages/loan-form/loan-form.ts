// src/app/pages/loan-form/loan-form.ts
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { LoanService, CreateLoanDto, Loan } from '../../services/loan';
import { BookService } from '../../services/book';
import { Book } from '../../models/book.model';
import { MemberService, Member } from '../../services/member';

@Component({
  selector: 'app-loan-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './loan-form.html',
  styleUrls: ['./loan-form.css']
})
export class LoanFormComponent implements OnInit {
  private loanService = inject(LoanService);
  private bookService = inject(BookService);
  private memberService = inject(MemberService);
  public router = inject(Router);
  private route = inject(ActivatedRoute);

  form = new FormGroup({
    bookId: new FormControl<number | null>(null, Validators.required),
    memberId: new FormControl<number | null>(null, Validators.required),
    days: new FormControl<number | null>(14, Validators.min(1)),
    status: new FormControl<'ACTIVE' | 'RETURNED' | 'OVERDUE'>('ACTIVE'),
    returnDate: new FormControl<string | null>(null)
  });

  books: Book[] = [];
  members: Member[] = [];
  submitting = false;
  loading = false;
  error = '';
  loanId: number | null = null;

  ngOnInit(): void {
    this.loadBooks();
    this.loadMembers();

    // Si viene un id en la ruta → estamos editando
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.loanId = +idParam;
      this.loadLoan(this.loanId);
    }
  }

  loadBooks() {
    this.bookService.getAll().subscribe({
      next: (data) => this.books = data,
      error: (err) => console.error('Error al cargar libros', err)
    });
  }

  loadMembers() {
    this.memberService.getAll().subscribe({
      next: (data) => this.members = data,
      error: (err) => console.error('Error al cargar miembros', err)
    });
  }

  loadLoan(id: number) {
    this.loading = true;
    this.loanService.getById(id).subscribe({
      next: (loan) => {
        this.form.patchValue({
          bookId: loan.bookId,
          memberId: loan.memberId,
          days: loan.dueDate ? this.calculateDays(loan.loanDate, loan.dueDate) : 14,
          status: loan.status,
          returnDate: loan.returnDate || null
        });
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al cargar préstamo', err);
        this.loading = false;
      }
    });
  }

  calculateDays(loanDate: string, dueDate: string): number {
    const loan = new Date(loanDate);
    const due = new Date(dueDate);
    const diff = due.getTime() - loan.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const dto: CreateLoanDto = {
      bookId: this.form.value.bookId!,
      memberId: this.form.value.memberId!,
      days: this.form.value.days || 14,
      status: this.form.value.status || undefined,
      returnDate: this.form.value.returnDate || undefined
    };

    this.submitting = true;
    const request$ = this.loanId
      ? this.loanService.update(this.loanId, dto)
      : this.loanService.create(dto);

    request$.subscribe({
      next: () => {
        this.submitting = false;
        this.router.navigateByUrl('/loans');
      },
      error: (err) => {
        console.error('Error al guardar préstamo', err);
        this.error = err?.message || 'Error al guardar préstamo';
        this.submitting = false;
      }
    });
  }
}
