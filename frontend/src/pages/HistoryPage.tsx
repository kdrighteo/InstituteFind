import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getContacts, type Contact } from '../api/contacts';

const HistoryPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  const { data: contacts = [], isLoading, isError, refetch } = useQuery<Contact[]>({
    queryKey: ['contacts', { search: searchQuery }],
    queryFn: () => getContacts({ search: searchQuery }),
  });

  if (isLoading) {
    return (
      <div className="container p-8 text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-blue-500 mx-auto mb-4"></div>
        <p>Loading history...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container p-8 text-center">
        <p className="text-red-600 mb-4">Failed to load history.</p>
        <button 
          onClick={() => refetch()}
          className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold text-gray-900">Search History</h1>
            <div className="relative w-64">
              <input
                type="text"
                placeholder="Search history..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {contacts.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <p>No search history found.</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {contacts.map((contact) => (
              <div key={contact.id} className="p-4 hover:bg-gray-50">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                    {contact.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="ml-4 flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-medium text-blue-600">
                        <Link to={`/contacts/${contact.id}`} className="hover:underline">
                          {contact.name}
                        </Link>
                      </h3>
                      <div className="text-xs text-gray-500">
                        {new Date(contact.updatedAt).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="mt-1 text-sm text-gray-500">
                      {contact.city}{contact.country ? `, ${contact.country}` : ''}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryPage;
