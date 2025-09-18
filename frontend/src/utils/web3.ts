// This file handles Web3/MetaMask initialization and error handling

// Check if MetaMask is installed
export const isMetaMaskInstalled = () => {
  if (typeof window === 'undefined') return false;
  return Boolean((window as any).ethereum && (window as any).ethereum.isMetaMask);
};

// Safe initialization of Web3
export const initializeWeb3 = async () => {
  try {
    if (!isMetaMaskInstalled()) {
      console.warn('MetaMask is not installed');
      return null;
    }
    
    const { ethereum } = window as any;
    
    // Request account access if needed
    const accounts = await ethereum.request({ method: 'eth_requestAccounts' });
    if (accounts.length === 0) {
      console.warn('No accounts found');
      return null;
    }
    
    return {
      account: accounts[0],
      chainId: ethereum.chainId,
    };
  } catch (error) {
    console.error('Error initializing Web3:', error);
    return null;
  }
};
