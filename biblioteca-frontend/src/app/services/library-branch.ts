// src/app/services/library-branch.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

// Modelo de sucursal
export interface LibraryBranch {
  id: number;
  name: string;
  location?: string;
}

@Injectable({
  providedIn: 'root',
})
export class LibraryBranchService {
  private http = inject(HttpClient);
  // Endpoint ajustado según tu backend
  private apiUrl = `${environment.apiBase}/library-branches`;

  // Obtener todas las sucursales
  getAll(): Observable<LibraryBranch[]> {
    return this.http.get<LibraryBranch[]>(this.apiUrl);
  }

  // Obtener sucursal por ID
  getById(id: number): Observable<LibraryBranch> {
    return this.http.get<LibraryBranch>(`${this.apiUrl}/${id}`);
  }

  // Crear nueva sucursal
  create(branch: LibraryBranch): Observable<LibraryBranch> {
    return this.http.post<LibraryBranch>(this.apiUrl, branch);
  }

  // Actualizar sucursal
  update(id: number, branch: LibraryBranch): Observable<LibraryBranch> {
    return this.http.put<LibraryBranch>(`${this.apiUrl}/${id}`, branch);
  }

  // Eliminar sucursal
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
