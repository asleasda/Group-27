import { useState } from 'react'


export default function App() {
  const products = [
    { name: "Laptocp", price: 2512.3 },
    { name: "airplane", price: 1521 },
    { name: "Headsphones", price: 300 },
    { name: "Keyboaard", price: 200 },
  ];

  
  const totalPrice = products.reduce((sum, product) => {
    return sum + product.price;
  }, 0);

  return (
    <div>
      <h2>list</h2>

      <ul>
        {products.map((product, index) => (
          <li key={index}>
            {product.name} - {product.price}₾
          </li>
        ))}
      </ul>

      <h3>ჯამური ფასი: {totalPrice}₾</h3>
    </div>
  );
}
