import React from "react";
import { Link } from "react-router-dom";

const money = new Intl.NumberFormat("es-UY", {
  style: "currency",
  currency: "UYU",
  maximumFractionDigits: 0,
});

function Item({ product }) {
  return (
    <article className="bg-[#e9e4d9]">
      <Link
        to={`/item/${product.id}`}
        className="relative block aspect-[.95] overflow-hidden bg-[#ddd6c7]"
      >
        <img
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
          src={product.image}
          alt={product.title}
        />
        {product.stock === 0 && (
          <span className="absolute right-4 top-4 bg-text px-3 py-2 text-[.65rem] uppercase text-white">
            Sin stock
          </span>
        )}
      </Link>
      <div className="p-5">
        <p className="mb-3 font-mono text-[.7rem] uppercase tracking-[.08em] text-accent">
          {product.category}
        </p>
        <h2 className="mb-2 font-serif text-2xl">{product.title}</h2>
        <strong className="mb-5 block">{money.format(product.price)}</strong>
        <Link
          className="text-[.8rem] text-[#7c4032] underline underline-offset-4"
          to={`/item/${product.id}`}
        >
          Ver detalle <span>→</span>
        </Link>
      </div>
    </article>
  );
}

export default Item;
