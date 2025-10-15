import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

export interface Loan {
  id: number;
  bookId: number;
  bookTitle?: string;
  memberId: number;
  memberName?: string;
  loanDate: string;
  dueDate: string;
  returnDate?: string;
  status: 'ACTIVE' | 'RETURNED' | 'OVERDUE';
}

export interface CreateLoanDto {
  bookId: number;
  memberId: number;
  days?: number;
  status?: 'ACTIVE' | 'RETURNED' | 'OVERDUE';
  returnDate?: string;
}

@Injectable({
  providedIn: 'root',
})
export class LoanService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiBase}/loans`;

  // Obtener todos los préstamos
  getAll(): Observable<Loan[]> {
    return this.http.get<Loan[]>(this.apiUrl);
  }

  // Obtener un préstamo por ID
  getById(id: number): Observable<Loan> {
    return this.http.get<Loan>(`${this.apiUrl}/${id}`);
  }

  // Crear un préstamo
  create(dto: CreateLoanDto): Observable<Loan> {
    return this.http.post<Loan>(this.apiUrl, dto);
  }

  // Actualizar un préstamo
  update(id: number, dto: CreateLoanDto): Observable<Loan> {
    return this.http.put<Loan>(`${this.apiUrl}/${id}`, dto);
  }

  // Eliminar un préstamo
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

 // Obtener préstamos por ID de miembro
getByMemberId(memberId: number): Observable<Loan[]> {
  return this.http.get<Loan[]>(`${this.apiUrl}/member/${memberId}`);
}
}
