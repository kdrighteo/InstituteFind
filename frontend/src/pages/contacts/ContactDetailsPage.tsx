import { useParams, Link, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getContact, deleteContact } from '../../api/contacts';

const ContactDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    data: contact,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['contact', id],
    queryFn: () => getContact(Number(id!)),
  });

  const deleteMutation = useMutation({
    mutationFn: () => deleteContact(Number(id!)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] });
      navigate('/contacts');
    },
  });

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this company? This action cannot be undone.')) {
      deleteMutation.mutate();
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="bg-red-50 p-4 rounded-lg">
        <p className="text-red-700">
          Error: {error instanceof Error ? error.message : 'Failed to load company details'}
        </p>
        <button 
          onClick={() => navigate(-1)}
          className="mt-4 text-sm text-blue-600 hover:text-blue-800"
        >
          &larr; Back to companies
        </button>
      </div>
    );
  }

  if (!contact) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium text-gray-900">Company not found</h3>
        <p className="mt-2 text-sm text-gray-500">The company you're looking for doesn't exist or has been removed.</p>
        <div className="mt-6">
          <Link 
            to="/contacts" 
            className="text-sm font-medium text-blue-600 hover:text-blue-500"
          >
            &larr; Back to companies
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center">
          <button
            onClick={() => navigate(-1)}
            className="mr-4 px-3 py-1 text-gray-600 hover:text-gray-900 rounded-md hover:bg-gray-100"
            aria-label="Go back"
          >
            ← Back
          </button>
          <h1 className="text-xl font-semibold text-gray-900">{contact.name}</h1>
          <div className="ml-auto flex space-x-3">
            <Link
              to={`/contacts/${id}/edit`}
              className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              ✏️ Edit
            </Link>
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50"
            >
              🗑️ {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        <div className="space-y-6">
          {/* Contact Card */}
          <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Contact Information</h2>
            
            <div className="space-y-4">
              {contact.emailAddress && (
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-5 w-5 text-gray-600 mr-2">
                    ✉️
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-500">Email</p>
                    <a 
                      href={`mailto:${contact.emailAddress}`} 
                      className="text-sm text-blue-600 hover:underline break-all"
                    >
                      {contact.emailAddress}
                    </a>
                  </div>
                </div>
              )}
              
              {contact.phoneNumber && (
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-5 w-5 text-gray-600 mr-2">
                    📞
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-500">Phone</p>
                    <a 
                      href={`tel:${contact.phoneNumber}`} 
                      className="text-sm text-blue-600 hover:underline"
                    >
                      {contact.phoneNumber}
                    </a>
                  </div>
                </div>
              )}
              
              {(contact.physicalAddress || contact.city || contact.country) && (
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-5 w-5 text-gray-600 mr-2">
                    📍
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-500">Address</p>
                    <p className="text-sm text-gray-900">
                      {[contact.physicalAddress, contact.city, contact.country].filter(Boolean).join(', ')}
                    </p>
                  </div>
                </div>
              )}

              {contact.website && (
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-5 w-5 text-gray-600 mr-2">
                    🌐
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-500">Website</p>
                    <a 
                      href={contact.website.startsWith('http') ? contact.website : `https://${contact.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:underline break-all"
                    >
                      {contact.website}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Institution Details */}
          {contact.category && (
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Institution Details</h2>
              <div className="flex items-center">
                <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 text-xl mr-3">
                  🏛️
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-500">Institution Type</p>
                  <p className="text-sm font-medium text-gray-900 capitalize">
                    {contact.category.replace(/-/g, ' ')}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Notes */}
          {contact.notes && (
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Additional Notes</h2>
              <div className="bg-white p-4 rounded border border-gray-200">
                <p className="text-sm text-gray-700 whitespace-pre-line">
                  {contact.notes}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactDetailsPage;
