import { apiClient } from './client';

export interface Contact {
  id: number;
  name: string;
  category: string;
  city: string;
  country: string;
  phoneNumber?: string;
  emailAddress?: string;
  website?: string;
  physicalAddress?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateContactData
  extends Omit<Contact, 'id' | 'createdAt' | 'updatedAt'> {}

export interface UpdateContactData extends Partial<CreateContactData> {}

export interface GetContactsParams {
  search?: string;
  category?: string;
  city?: string;
  country?: string;
  sort?: string;
  page?: number;
  limit?: number;
  [key: string]: string | number | undefined;
}

interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    total: number;
    totalPages: number;
    currentPage: number;
    pageSize: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

export const getContacts = async (params: GetContactsParams = {}) => {
  // Set default pagination if not provided
  const page = params.page || 1;
  const limit = params.limit || 10;
  
  // Transform params to match backend expectations
  const { search, sort, ...rest } = params;
  const searchParams: Record<string, string> = {};
  
  // Add pagination parameters
  searchParams.page = page.toString();
  searchParams.limit = limit.toString();
  
  // Add individual search parameters
  if (search) searchParams.search = search;
  if (sort) searchParams.sort = sort;
  
  // Add other filters
  Object.entries(rest).forEach(([key, value]) => {
    if (value !== undefined && value !== '') {
      searchParams[key] = value.toString();
    }
  });

  const response = await apiClient.get<PaginatedResponse<Contact>>('/contacts', { 
    params: searchParams,
    paramsSerializer: (params) => {
      return Object.entries(params)
        .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
        .join('&');
    }
  });
  
  return response.data;
};

export const getContact = async (id: number) => {
  const response = await apiClient.get<Contact>(`/contacts/${id}`);
  return response.data;
};

export const createContact = async (data: CreateContactData) => {
  const response = await apiClient.post<Contact>('/contacts', data);
  return response.data;
};

export const updateContact = async (id: number, data: UpdateContactData) => {
  const response = await apiClient.put<Contact>(`/contacts/${id}`, data);
  return response.data;
};

export const deleteContact = async (id: number) => {
  await apiClient.delete(`/contacts/${id}`);
};
