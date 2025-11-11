import { api } from './apiClient';

export interface Tender {
  id: string;
  title: string;
  description: string;
  referenceNumber: string;
  status: 'draft' | 'submitted' | 'under-review' | 'awarded' | 'rejected';
  organizationId: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface TendersResponse {
  success: boolean;
  data: {
    items: Tender[];
    total: number;
    page: number;
  };
}

export interface TenderResponse {
  success: boolean;
  data: Tender;
}

export interface QueryParams {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
}

export const tendersApi = {
  getAll: async (params?: QueryParams): Promise<TendersResponse> => {
    const response = await api.get('/tenders', { params });
    return response.data;
  },

  getById: async (id: string): Promise<TenderResponse> => {
    const response = await api.get(`/tenders/${id}`);
    return response.data;
  },

  create: async (tender: Partial<Tender>): Promise<TenderResponse> => {
    const response = await api.post('/tenders', tender);
    return response.data;
  },

  update: async (
    id: string,
    tender: Partial<Tender>
  ): Promise<TenderResponse> => {
    const response = await api.put(`/tenders/${id}`, tender);
    return response.data;
  },

  updateStatus: async (
    id: string,
    status: string,
    comment?: string
  ): Promise<TenderResponse> => {
    const response = await api.post(`/tenders/${id}/status`, {
      status,
      comment,
    });
    return response.data;
  },
};
