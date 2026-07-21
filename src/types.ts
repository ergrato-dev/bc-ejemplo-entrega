export interface Book {
  id: number;
  title: string;
  author: string;
  genre: string;
  stock: number;
  available: boolean;
}

export interface Summary {
  total: number;
  available: number;
  unavailable: number;
  lowestStockItem: Book | null;
}

export interface Report {
  summary: Summary;
  lowStockAlerts: Book[];
}
