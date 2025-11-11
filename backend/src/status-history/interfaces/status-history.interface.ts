export interface StatusHistory {
  id: string;
  tenderId: string;
  status: 'draft' | 'submitted' | 'under-review' | 'awarded' | 'rejected';
  comment?: string;
  changedBy: string;
  createdAt: Date;
}
