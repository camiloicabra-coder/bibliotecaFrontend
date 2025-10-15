export interface LibraryBranch {
  id: number;
  name: string;
  location: string;
}

export interface Book {
  id?: number;             // opcional porque al crear no se envía
  title: string;
  author?: string;
  isbn?: string;
  publishedYear?: number;
  totalCopies?: number;
  availableCopies?: number;
   library?: {
    id: number;
    name: string;
    address?: string;
  };
}
