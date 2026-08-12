import React from "react";
import { Link } from "react-router-dom";
import ItemCount from "./ItemCount";

const money = new Intl.NumberFormat("es-UY", {
  style: "currency",
  currency: "UYU",
  maximumFractionDigits: 0,
});

function ItemDetail({
  product,
  quantity,
  onDecrease,
  onIncrease,
  onAdd,
  added,
  cartQuantity,
}) {
  return (
    <article className="grid items-center gap-8 md:grid-cols-[1.1fr_.9fr] md:gap-[7vw]">
      <div className="aspect-[.9] overflow-hidden bg-[#ddd6c7]">
        <img
          className="h-full w-full object-cover"
          src={product.image}
          alt={product.title}
        />
      </div>
      <div className="max-w-100">
        <p className="mb-3 font-mono text-[.7rem] uppercase tracking-[.08em] text-accent">
          {product.category}
        </p>
        <h1 className="mb-4 font-serif text-5xl leading-[.98] tracking-[-.055em] md:text-6xl">
          {product.title}
        </h1>
        <strong className="mb-7 block text-xl">
          {money.format(product.price)}
        </strong>
        <p className="mb-8 leading-relaxed text-[#69665d]">
          {product.description}
        </p>
        {product.stock === 0 ? (
          <p className="bg-[#f0ded8] p-4 text-[#a1362f]">
            Este objeto está temporalmente sin stock.
          </p>
        ) : added ? (
          <div className="bg-[#e4eadf] p-5">
            <p>
              Hay {cartQuantity} unidad{cartQuantity > 1 ? "es" : ""} de este
              producto en el carrito.
            </p>
            <Link
              className="mt-3 inline-block bg-text px-5 py-4 text-[.78rem] font-semibold text-white"
              to="/cart"
            >
              Ir al carrito
            </Link>
          </div>
        ) : (
          <ItemCount
            quantity={quantity}
            stock={product.stock}
            onDecrease={onDecrease}
            onIncrease={onIncrease}
            onAdd={onAdd}
          />
        )}
      </div>
    </article>
  );
}

export default ItemDetail;
