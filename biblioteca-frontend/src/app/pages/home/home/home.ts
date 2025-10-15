import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule],
  template: `
    <h1>Bienvenido a la Biblioteca</h1>
    <div>
      <button routerLink="/books">Libros</button>
      <button routerLink="/members">Miembros</button>
      <button routerLink="/loans">Préstamos</button>
    </div>
  `,
  styles: [`
    div { display: flex; gap: 10px; margin-top: 20px; }
    button { padding: 8px 16px; cursor: pointer; }
  `]
})
export class HomeComponent {}  // IMPORTANTE: exportar la clase
