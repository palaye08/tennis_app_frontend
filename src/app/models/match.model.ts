export interface Match {
  id?: number;
  num: string;
  nombreDeSet: number;
  statut: 'EN_COURS' | 'TERMINE' | 'A_VENIR';
  createdAt?: string;
}
