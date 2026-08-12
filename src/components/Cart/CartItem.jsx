import React from "react";
import { useCart } from "../../context/CartContext";

const money = new Intl.NumberFormat("es-UY", {
  style: "currency",
  currency: "UYU",
  maximumFractionDigits: 0,
});

function CartItem({ item }) {
  const { removeItem, updateItemQuantity } = useCart();
  return (
    <article className="mb-6 grid grid-cols-[105px_1fr] gap-x-5 border-b border-[#d9d4ca] pb-6 sm:grid-cols-[105px_1fr_auto]">
      <img
        className="row-span-3 h-29.5 w-26.25 object-cover"
        src={item.image}
        alt={item.title}
      />
      <div>
        <p className="mb-1 mt-1 font-mono text-[.65rem] uppercase text-[#9a5746]">
          {item.category}
        </p>
        <h2 className="mb-2 font-serif text-xl">{item.title}</h2>
        <span className="text-sm text-[#69665d]">
          Precio unitario: {money.format(item.price)}
        </span>
      </div>
      <strong className="col-start-2 mt-3 sm:col-start-auto sm:mt-0 sm:self-center">
        Subtotal: {money.format(item.price * item.quantity)}
      </strong>
      <div className="col-start-2 mt-3 flex items-center gap-4 sm:mt-0">
        <div className="flex h-9 items-center border border-[#bcb6aa]">
          <button
            className="h-full w-9 text-lg disabled:cursor-not-allowed disabled:opacity-30"
            type="button"
            onClick={() => updateItemQuantity(item.id, item.quantity - 1)}
            disabled={item.quantity <= 1}
            aria-label={`Quitar una unidad de ${item.title}`}
          >
            −
          </button>
          <span className="w-8 text-center text-sm">{item.quantity}</span>
          <button
            className="h-full w-9 text-lg disabled:cursor-not-allowed disabled:opacity-30"
            type="button"
            onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
            disabled={item.quantity >= item.stock}
            aria-label={`Agregar una unidad de ${item.title}`}
          >
            +
          </button>
        </div>
        <button
          className="bg-transparent p-0 text-[.73rem] text-[#777167] underline"
          type="button"
          onClick={() => removeItem(item.id)}
          aria-label={`Quitar ${item.title}`}
        >
          Quitar
        </button>
      </div>
    </article>
  );
}

export default CartItem;
