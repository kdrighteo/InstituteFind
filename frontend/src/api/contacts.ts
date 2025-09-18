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
  [key: string]: string | undefined;
}

export const getContacts = async (params: GetContactsParams = {}) => {
  // Transform params to match backend expectations
  const { search, ...rest } = params;
  const searchParams: Record<string, string> = {};
  
  // Add individual search parameters
  if (search) searchParams.search = search;
  
  // Add other filters
  Object.entries(rest).forEach(([key, value]) => {
    if (value !== undefined && value !== '') {
      searchParams[key] = value;
    }
  });

  const response = await apiClient.get<Contact[]>('/contacts', { 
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
