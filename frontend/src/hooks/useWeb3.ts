import { useState, useEffect, useCallback } from 'react';

type Web3State = {
  isConnected: boolean;
  account: string | null;
  chainId: string | null;
  error: string | null;
  connect: () => Promise<void>;
};

export const useWeb3 = (): Web3State => {
  const [state, setState] = useState<Omit<Web3State, 'connect'>>({
    isConnected: false,
    account: null,
    chainId: null,
    error: null,
  });

  const connect = useCallback(async () => {
    try {
      if (typeof window.ethereum === 'undefined') {
        throw new Error('Please install MetaMask or another Web3 wallet');
      }

      const accounts = await window.ethereum.request({ 
        method: 'eth_requestAccounts' 
      });

      if (!accounts || accounts.length === 0) {
        throw new Error('No accounts found');
      }

      const chainId = await window.ethereum.request({ method: 'eth_chainId' });

      setState({
        isConnected: true,
        account: accounts[0],
        chainId,
        error: null,
      });
    } catch (error) {
      console.error('Web3 connection error:', error);
      setState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Failed to connect to Web3',
      }));
    }
  }, []);

  useEffect(() => {
    // Only run on client-side
    if (typeof window === 'undefined') return;

    const handleAccountsChanged = (accounts: string[]) => {
      setState(prev => ({
        ...prev,
        account: accounts[0] || null,
        isConnected: accounts.length > 0,
      }));
    };

    const handleChainChanged = () => {
      window.location.reload();
    };

    if (window.ethereum) {
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);
    }

    return () => {
      if (window.ethereum) {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      }
    };
  }, []);

  return {
    ...state,
    connect,
  };
};
