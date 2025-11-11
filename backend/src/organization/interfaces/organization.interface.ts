export interface Organization {
  id: string;
  name: string;
  registrationNumber: string;
  contactEmail: string;
  contactPhone?: string;
  address?: string;
  createdAt: Date;
  updatedAt: Date;
}
