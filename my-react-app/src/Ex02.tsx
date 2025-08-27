import { useState } from 'react';

export default function ProductInfo() {
  const [product] = useState({
    id: 1,
    name: 'Coca cola',
    price: 1000,
    quantity: 10
  });

  return (
    <div>
      <p>Name: {product.name}</p>
    </div>
  );
}
