import { Routes } from '@angular/router';

export const routes: Routes = [
  // Página de inicio con botones
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home/home').then(m => m.HomeComponent),
  },

  // Books
  {
    path: 'books',
    loadComponent: () =>
      import('./pages/book-list/book-list').then(m => m.BookListComponent),
  },
  {
    path: 'books/new',
    loadComponent: () =>
      import('./pages/book-form/book-form').then(m => m.BookFormComponent),
  },
  {
    path: 'books/:id/edit',
    loadComponent: () =>
      import('./pages/book-form/book-form').then(m => m.BookFormComponent),
  },
  {
    path: 'books/:id',
    loadComponent: () =>
      import('./pages/book-detail/book-detail').then(m => m.BookDetailComponent),
  },

  // Members
  {
    path: 'members',
    loadComponent: () =>
      import('./pages/members/member-list/member-list').then(m => m.MemberListComponent),
  },
  {
    path: 'members/new',
    loadComponent: () =>
      import('./pages/members/member-form/member-form').then(m => m.MemberFormComponent),
  },
  {
    path: 'members/edit/:id',
    loadComponent: () =>
      import('./pages/members/member-form/member-form').then(m => m.MemberFormComponent),
  },

  // Loans
  {
    path: 'loans',
    loadComponent: () =>
      import('./pages/loan-list/loan-list').then(m => m.LoanListComponent),
  },
  {
    path: 'loans/new',
    loadComponent: () =>
      import('./pages/loan-form/loan-form').then(m => m.LoanFormComponent),
  },
  {
    path: 'loans/:id/edit',
    loadComponent: () =>
      import('./pages/loan-form/loan-form').then(m => m.LoanFormComponent),
  },

  // Library Branches
  {
    path: 'branches',
    loadComponent: () =>
      import('./library-branches/library-branches/library-branches').then(
        m => m.LibraryBranches
      ),
  },
  {
    path: 'branches/new',
    loadComponent: () =>
      import(
        './library-branches/library-branch-form/library-branch-form'
      ).then(m => m.LibraryBranchForm),
  },

  // Wildcard: si la ruta no existe, va al Home
  { path: '**', redirectTo: '' },
];
