import { useState } from 'react';
import { isAvailable } from '../../services/storage';

export default function StorageWarning() {
  const [available] = useState(isAvailable);
  if (available) return null;
  return (
    <div className="storage-warning" role="alert">
      Your browser is blocking local storage, so carts, orders and CRM data can't be saved. Check your privacy settings or try another browser.
    </div>
  );
}
