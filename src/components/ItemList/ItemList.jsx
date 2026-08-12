import React from "react";
import Item from "./Item";

function ItemList({ products }) {
  if (!products.length)
    return (
      <p className="py-20 text-center text-lg">
        No encontramos productos en esta categoría.
      </p>
    );
  return (
    <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <Item key={product.id} product={product} />
      ))}
    </section>
  );
}

export default ItemList;
