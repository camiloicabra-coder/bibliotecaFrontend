// src/app/pages/book-form/book-form.ts
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { BookService, CreateBookDto } from '../../services/book';
import { LibraryBranchService, LibraryBranch } from '../../services/library-branch';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './book-form.html',
  styleUrls: ['./book-form.css'],
})
export class BookFormComponent implements OnInit {
  private bookService = inject(BookService);
  private librarybranchService = inject(LibraryBranchService);
  public router = inject(Router);

  form = new FormGroup({
    title: new FormControl('', [Validators.required, Validators.minLength(2)]),
    author: new FormControl(''),
    isbn: new FormControl(''),
    publishedYear: new FormControl<number | null>(null),
    totalCopies: new FormControl<number>(1, [Validators.required, Validators.min(1)]),
    libraryId: new FormControl<number | null>(null, Validators.required)
  });

  branches: LibraryBranch[] = [];
  loadingBranches = false;
  submitting = false;
  error = '';

  ngOnInit(): void {
    this.loadBranches();
  }

  loadBranches() {
    this.loadingBranches = true;
    this.librarybranchService.getAll().subscribe({
      next: (b) => {
        this.branches = b;
        this.loadingBranches = false;
      },
      error: (err) => {
        console.error('Error al cargar sucursales', err);
        this.loadingBranches = false;
      }
    });
  }

  submit() {
    this.error = '';
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const dto: CreateBookDto = {
      title: this.form.value.title!,
      author: this.form.value.author || undefined,
      isbn: this.form.value.isbn || undefined,
      publishedYear: this.form.value.publishedYear ?? undefined,
      totalCopies: this.form.value.totalCopies ?? 1,
      libraryId: this.form.value.libraryId ?? undefined
    };

    this.submitting = true;
    this.bookService.create(dto).subscribe({
      next: (created) => {
        this.submitting = false;
        // navega a la lista
        this.router.navigateByUrl('/books');
      },
      error: (err) => {
        console.error('Error al crear libro', err);
        this.error = err?.message ?? 'Error al crear el libro';
        this.submitting = false;
      }
    });
  }
}
