import { useMemo, useState } from "react";

type Product = { id: number; name: string; price: number };
type Cart = Record<number, number>;

const products: Product[] = [
  { id: 1, name: "Keyboard", price: 60 },
  { id: 2, name: "Mouse", price: 30 },
  { id: 3, name: "Monitor", price: 250 },
];

export function ShoppingCart() {
  const [cart, setCart] = useState<Cart>({});

  function changeQuantity(productId: number, amount: number) {
    setCart((current) => {
      const quantity = Math.max(0, (current[productId] ?? 0) + amount);
      const next = { ...current };
      if (quantity === 0) delete next[productId];
      else next[productId] = quantity;
      return next;
    });
  }

  const total = useMemo(
    () => products.reduce((sum, product) => sum + product.price * (cart[product.id] ?? 0), 0),
    [cart]
  );

  return (
    <section className="panel">
      <ul>
        {products.map((product) => (
          <li className="row" key={product.id}>
            <span>{product.name} - ${product.price}</span>
            <button onClick={() => changeQuantity(product.id, -1)} disabled={!cart[product.id]}>-</button>
            <output aria-label={`${product.name} quantity`}>{cart[product.id] ?? 0}</output>
            <button onClick={() => changeQuantity(product.id, 1)}>+</button>
          </li>
        ))}
      </ul>
      <strong>Total: ${total}</strong>
    </section>
  );
}
