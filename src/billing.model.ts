export interface Billing {
  id: string;
  createdAt: Date;
  status: 'active' | 'archived';
}
