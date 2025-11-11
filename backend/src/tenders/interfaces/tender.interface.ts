export interface Tender {
  id: string;
  title: string;
  description: string;
  referenceNumber: string;
  status: 'draft' | 'submitted' | 'under-review' | 'awarded' | 'rejected';
  organizationId: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}
