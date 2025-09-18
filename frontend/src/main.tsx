import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { QueryClientProvider } from './providers/QueryClientProvider';
import App from './App';
import HomePage from './pages/HomePage';
import ContactsPage from './pages/contacts/ContactsPage';
import ContactDetailsPage from './pages/contacts/ContactDetailsPage';
import CreateContactPage from './pages/contacts/CreateContactPage';
import EditContactPage from './pages/contacts/EditContactPage';
import HistoryPage from './pages/HistoryPage';
import NotFoundPage from './pages/NotFoundPage';
import './index.css';

// Add ethereum to the window interface
declare global {
  interface Window {
    ethereum?: {
      isMetaMask?: boolean;
      request: (request: { method: string; params?: any[] }) => Promise<any>;
      on: (event: string, callback: (...args: any[]) => void) => void;
      removeListener: (event: string, callback: (...args: any[]) => void) => void;
    };
  }
}

// Handle Web3 provider injection
const handleEthereum = () => {
  const { ethereum } = window;
  
  if (ethereum) {
    console.log('Ethereum successfully detected!');
    // Handle any initial setup here if needed
  } else {
    console.warn('No Ethereum provider detected. Some features may be limited.');
  }
};

// Only run on client-side
if (typeof window !== 'undefined') {
  // Check if ethereum is injected
  if (window.ethereum) {
    handleEthereum();
  } else {
    // Listen for the injection event
    window.addEventListener('ethereum#initialized', handleEthereum, {
      once: true,
    });

    // If the event is not dispatched by the end of the timeout,
    // the user probably doesn't have MetaMask installed.
    setTimeout(handleEthereum, 3000);
  }
}

// Configure the router with breadcrumb information
const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <QueryClientProvider>
        <App />
      </QueryClientProvider>
    ),
    errorElement: <NotFoundPage />,
    handle: {
      crumb: () => ({ label: 'Home', path: '/' }),
    },
    children: [
      {
        index: true,
        element: <HomePage />,
        handle: {
          crumb: () => ({ label: 'Home' }),
        },
      },
      {
        path: 'contacts',
        handle: {
          crumb: () => ({ label: 'Contacts', path: '/contacts' }),
        },
        children: [
          {
            index: true,
            element: <ContactsPage />,
            handle: {
              crumb: () => ({ label: 'All Contacts' }),
            },
          },
          {
            path: 'new',
            element: <CreateContactPage />,
            handle: {
              crumb: () => ({ label: 'New Contact' }),
            },
          },
          {
            path: ':id',
            element: <ContactDetailsPage />,
            handle: {
              crumb: (data: any) => ({
                label: data?.contact?.name || 'Contact Details',
                path: `/contacts/${data?.contact?.id}`,
              }),
            },
            loader: async ({ params }) => {
              // You would typically fetch the contact data here
              return { contact: { id: params.id, name: 'Contact Name' } };
            },
          },
          {
            path: ':id/edit',
            element: <EditContactPage />,
            handle: {
              crumb: (data: any) => ({
                label: `Edit ${data?.contact?.name || 'Contact'}`,
              }),
            },
            loader: async ({ params }) => {
              // You would typically fetch the contact data here
              return { contact: { id: params.id, name: 'Contact Name' } };
            },
          },
        ],
      },
      {
        path: 'history',
        element: <HistoryPage />,
        handle: {
          crumb: () => ({ label: 'History', path: '/history' }),
        },
      },
    ],
  },
]);

// Render the app
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
