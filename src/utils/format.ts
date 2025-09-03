/**
 * Format an Ethereum address to a shortened form
 * @param address The Ethereum address to format
 * @returns The formatted address (e.g., 0x1234...5678)
 */
export function formatAddress(address: string): string {
  if (!address) return '';
  
  if (address.length < 10) return address;
  
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

/**
 * Format an ETH amount with appropriate precision
 * @param amount The ETH amount as a string
 * @returns The formatted ETH amount
 */
export function formatEth(amount: string): string {
  if (!amount) return '0';
  
  const num = parseFloat(amount);
  
  if (isNaN(num)) return '0';
  
  // For very small amounts, show more decimal places
  if (num < 0.0001) {
    return num.toFixed(8);
  } else if (num < 0.01) {
    return num.toFixed(6);
  } else if (num < 1) {
    return num.toFixed(4);
  } else {
    return num.toFixed(2);
  }
}

/**
 * Format a timestamp as a relative time string
 * @param timestamp The Unix timestamp (in seconds)
 * @returns A relative time string (e.g., "2 hours ago")
 */
export function formatRelativeTime(timestamp: number): string {
  if (!timestamp) return '';
  
  const now = Math.floor(Date.now() / 1000);
  const diff = now - timestamp;
  
  if (diff < 60) {
    return 'just now';
  } else if (diff < 3600) {
    const minutes = Math.floor(diff / 60);
    return `${minutes} minute${minutes !== 1 ? 's' : ''} ago`;
  } else if (diff < 86400) {
    const hours = Math.floor(diff / 3600);
    return `${hours} hour${hours !== 1 ? 's' : ''} ago`;
  } else if (diff < 2592000) {
    const days = Math.floor(diff / 86400);
    return `${days} day${days !== 1 ? 's' : ''} ago`;
  } else if (diff < 31536000) {
    const months = Math.floor(diff / 2592000);
    return `${months} month${months !== 1 ? 's' : ''} ago`;
  } else {
    const years = Math.floor(diff / 31536000);
    return `${years} year${years !== 1 ? 's' : ''} ago`;
  }
}

