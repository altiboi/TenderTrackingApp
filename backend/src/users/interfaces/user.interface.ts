export interface User {
  id: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'bid-manager' | 'viewer';
  organizationId?: string;
  createdAt: Date;
  updatedAt: Date;
}
