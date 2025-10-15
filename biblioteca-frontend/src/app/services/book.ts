// src/app/services/book.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Book } from '../models/book.model';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface CreateBookDto {
  title: string;
  author?: string;
  isbn?: string;
  publishedYear?: number;
  totalCopies?: number;
  libraryId?: number;
}

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiBase}/books`;

  getAll(): Observable<Book[]> {
    return this.http.get<Book[]>(this.apiUrl);
  }

  getById(id: number): Observable<Book> {
    return this.http.get<Book>(`${this.apiUrl}/${id}`);
  }

  // <-- actualizado: recibe DTO con libraryId
  create(dto: CreateBookDto): Observable<Book> {
    return this.http.post<Book>(this.apiUrl, dto);
  }

  update(id: number, book: Book): Observable<Book> {
    return this.http.put<Book>(`${this.apiUrl}/${id}`, book);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
