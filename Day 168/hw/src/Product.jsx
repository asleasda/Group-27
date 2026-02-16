import React from 'react';

function Products() {
  const products = [
    { name: 'პროდუქტი ა', price: 10 },
    { name: 'პროდუქტი ბც', price: 15 },
    { name: 'პროდუქტი ც', price: 20 },
  ];

  
  const totalPrice = products.reduce((sum, product) => sum + product.price, 0);

  return (
    <div>
      <h2>პროდუქტები</h2>
      <ul>
        {products.map((p, index) => (
          <li key={index}>
            {p.name} - {p.price} ლარი
          </li>
        ))}
      </ul>
      <p>ჯამური ფასი: {totalPrice} ლარი</p>
    </div>
  );
}

export default Products;
