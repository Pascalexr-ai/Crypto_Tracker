
import { useEffect, useState } from 'react';

export const usePriceFlash = (price) => {
  const [flashClass, setFlashClass] = useState('');

  useEffect(() => {
    setFlashClass(price >= 0 ? 'price-flash-up' : 'price-flash-down');
    const timeout = setTimeout(() => setFlashClass(''), 500);
    return () => clearTimeout(timeout);
  }, [price]);

  return flashClass;
};
