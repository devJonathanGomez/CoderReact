import React from "react";

function ItemCount({ quantity, stock, onDecrease, onIncrease, onAdd }) {
  return (
    <div>
      <div
        className="mb-4 flex h-11.5 w-32.5 items-center justify-between border border-[#bcb6aa]"
        aria-label="Seleccionar cantidad"
      >
        <button
          className="h-full w-10 text-xl disabled:cursor-not-allowed disabled:opacity-30"
          type="button"
          onClick={onDecrease}
          disabled={quantity <= 1}
          aria-label="Restar una unidad"
        >
          −
        </button>
        <span>{quantity}</span>
        <button
          className="h-full w-10 text-xl disabled:cursor-not-allowed disabled:opacity-30"
          type="button"
          onClick={onIncrease}
          disabled={quantity >= stock}
          aria-label="Sumar una unidad"
        >
          +
        </button>
      </div>
      <button
        type="button"
        className="min-w-60 bg-text px-5 py-4 text-[.78rem] font-semibold tracking-[.02em] text-white"
        onClick={onAdd}
      >
        Agregar al carrito
      </button>
      <small className="mt-3 block text-[#777167]">
        Quedan {stock} unidades disponibles
      </small>
    </div>
  );
}

export default ItemCount;
