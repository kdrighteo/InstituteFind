import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { QueryClientProvider } from './providers/QueryClientProvider';
import { BrowserRouter } from 'react-router-dom';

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

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <QueryClientProvider>
        <App />
      </QueryClientProvider>
    </BrowserRouter>
  </React.StrictMode>
);
