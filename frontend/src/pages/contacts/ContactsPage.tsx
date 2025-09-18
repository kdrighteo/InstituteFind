import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getContacts, type Contact } from '../../api/contacts';
// Icons removed

const ContactsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  const { data: contacts = [], isLoading, isError, refetch } = useQuery<Contact[]>({
    queryKey: ['contacts', { search: searchQuery }],
    queryFn: () => getContacts({ search: searchQuery }),
  });

  if (isLoading) {
    return (
      <div className="container p-8 text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-blue-500 mx-auto mb-4"></div>
        <p>Loading contacts...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container p-8 text-center">
        <p className="text-red-600 mb-4">Failed to load contacts.</p>
        <button 
          onClick={() => refetch()}
          className="btn btn-outline"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div style={{
      backgroundColor: 'var(--background)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)',
      overflow: 'hidden',
      border: '1px solid var(--border)'
    }}>
      <div style={{
        padding: 'var(--space-6)',
        borderBottom: '1px solid var(--border)',
        backgroundColor: 'var(--surface)'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 'var(--space-4)'
        }}>
          <h1 style={{
            fontSize: 'var(--text-xl)',
            fontWeight: 'var(--font-semibold)',
            color: 'var(--text-primary)',
            margin: 0
          }}>
African Companies
          </h1>
          <Link
            to="/contacts/new"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 'var(--space-2) var(--space-4)',
              backgroundColor: 'var(--primary)',
              color: 'white',
              fontSize: 'var(--text-sm)',
              fontWeight: 'var(--font-medium)',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-sm)',
              textDecoration: 'none',
              transition: 'var(--transition)',
              border: 'none',
              cursor: 'pointer',
              whiteSpace: 'nowrap'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--primary-hover)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--primary)';
            }}
          >
+ Add Company
          </Link>
        </div>
      </div>

      <div style={{ padding: 'var(--space-6)' }}>
        {/* Search */}
        <div style={{ marginBottom: 'var(--space-6)' }}>
          <div style={{ position: 'relative', maxWidth: '28rem' }}>
            <input
              type="text"
              style={{
                display: 'block',
                width: '100%',
                padding: 'var(--space-2) var(--space-4)',
                paddingRight: 'calc(var(--space-10) + var(--space-2))',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--background)',
                fontSize: 'var(--text-sm)',
                lineHeight: 'var(--leading-normal)',
                color: 'var(--text-primary)',
                transition: 'var(--transition)',
                outline: 'none'
              }}
              placeholder="Search institutions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={(e) => {
                e.target.style.borderColor = 'var(--primary)';
                e.target.style.boxShadow = '0 0 0 2px var(--primary-light)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'var(--border)';
                e.target.style.boxShadow = 'none';
              }}
            />
            <div style={{
              position: 'absolute',
              right: 'var(--space-2)',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-tertiary)'
            }}>
              🔍
            </div>
          </div>
        </div>

        {/* Results Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 'var(--space-4)'
        }}>
          <p style={{
            fontSize: 'var(--text-sm)',
            color: 'var(--text-secondary)',
            margin: 0
          }}>
            {contacts.length} {contacts.length === 1 ? 'institution' : 'institutions'} found
          </p>
        </div>

        {/* Contacts List */}
        {contacts.length === 0 ? (
          <div style={{
            backgroundColor: 'var(--background)',
            borderRadius: 'var(--radius-lg)', 
            boxShadow: 'var(--shadow-sm)', 
            padding: 'var(--space-8)',
            textAlign: 'center',
            border: '1px solid var(--border)'
          }}>
            <div style={{
              margin: '0 auto',
              height: '3rem',
              width: '3rem',
              borderRadius: '9999px',
              backgroundColor: 'var(--primary-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 'var(--text-xl)',
              color: 'var(--primary)',
              marginBottom: 'var(--space-4)'
            }}>
              🏛️
            </div>
            <h3 style={{
              fontSize: 'var(--text-lg)',
              fontWeight: 'var(--font-medium)',
              color: 'var(--text-primary)',
              margin: 0
            }}>
              No institutions
            </h3>
            <p style={{
              marginTop: 'var(--space-1)',
              fontSize: 'var(--text-sm)',
              color: 'var(--text-secondary)'
            }}>
              Get started by adding a new institution.
            </p>
            <div style={{ marginTop: 'var(--space-6)' }}>
              <Link
                to="/contacts/new"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 'var(--space-2) var(--space-4)',
                  backgroundColor: 'var(--primary)',
                  color: 'white',
                  fontSize: 'var(--text-sm)',
                  fontWeight: 'var(--font-medium)',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: 'var(--shadow-sm)',
                  textDecoration: 'none',
                  transition: 'var(--transition)',
                  border: 'none',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--primary-hover)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--primary)';
                }}
              >
                + Add Institution
              </Link>
            </div>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gap: 'var(--space-4)',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 20rem), 1fr))'
          }}>
            {contacts.map((contact) => (
              <Link
                key={contact.id}
                to={`/contacts/${contact.id}`}
                style={{
                  display: 'block',
                  textDecoration: 'none',
                  color: 'inherit'
                }}
              >
                <div style={{
                  backgroundColor: 'var(--background)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: 'var(--space-4)',
                  transition: 'var(--transition)',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
                >
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div style={{
                      flexShrink: 0,
                      height: '2.5rem',
                      width: '2.5rem',
                      borderRadius: '9999px',
                      backgroundColor: 'var(--primary-light)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 'var(--text-lg)',
                      color: 'var(--primary)',
                      marginRight: 'var(--space-3)'
                    }}>
                      🏛️
                    </div>
                    <div>
                      <h3 style={{
                        fontSize: 'var(--text-sm)',
                        fontWeight: 'var(--font-medium)',
                        color: 'var(--text-primary)',
                        margin: 0,
                        transition: 'var(--transition)'
                      }}>
                        {contact.name}
                      </h3>
                      <p style={{
                        fontSize: 'var(--text-xs)',
                        color: 'var(--text-secondary)',
                        margin: 'var(--space-1) 0 0',
                        textTransform: 'capitalize'
                      }}>
                        {contact.category?.replace(/-/g, ' ')}
                      </p>
                    </div>
                  </div>
                  {contact.city && (
                    <div style={{
                      marginTop: 'var(--space-3)',
                      display: 'flex',
                      alignItems: 'center',
                      fontSize: 'var(--text-xs)',
                      color: 'var(--text-secondary)'
                    }}>
                      <span>📍</span>
                      <span style={{ marginLeft: 'var(--space-1)' }}>
                        {[contact.city, contact.country].filter(Boolean).join(', ')}
                      </span>
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactsPage;
