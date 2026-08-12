import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import CartItem from "./CartItem";

const money = new Intl.NumberFormat("es-UY", {
  style: "currency",
  currency: "UYU",
  maximumFractionDigits: 0,
});

function Cart() {
  const { cart, totalPrice, clearCart } = useCart();
  if (!cart.length)
    return (
      <div className="mx-auto flex min-h-[360px] w-[calc(100%-48px)] max-w-[1160px] flex-col items-center justify-center gap-5 py-12 text-center text-lg">
        <p>Tu carrito está vacío.</p>
        <Link
          className="bg-text px-5 py-4 text-[.78rem] font-semibold text-white"
          to="/"
        >
          Explorar el catálogo
        </Link>
      </div>
    );
  return (
    <div className="mx-auto w-[calc(100%-48px)] max-w-[960px] py-12 md:py-[4.5rem]">
      <header className="mb-10">
        <p className="mb-3 font-mono text-[.7rem] uppercase tracking-[.08em] text-accent">
          MI SELECCIÓN
        </p>
        <h1 className="font-serif text-5xl leading-none tracking-[-.055em] md:text-6xl">
          Carrito
        </h1>
      </header>
      <div className="grid gap-12 md:grid-cols-[1.5fr_.75fr]">
        <section>
          {cart.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
          <button
            type="button"
            className="bg-transparent p-0 text-[.8rem] text-[#7c4032] underline underline-offset-4"
            onClick={clearCart}
          >
            Vaciar carrito
          </button>
        </section>
        <aside className="self-start bg-surface p-6">
          <p className="mb-4 font-mono text-[.7rem] uppercase tracking-[.08em] text-accent">
            RESUMEN
          </p>
          <div className="my-4 flex justify-between text-sm">
            <span>Suma de artículos</span>
            <strong>{money.format(totalPrice)}</strong>
          </div>
          <div className="my-4 flex justify-between text-sm">
            <span>Envío</span>
            <span>A coordinar</span>
          </div>
          <hr className="border-[#c9c1b3]" />
          <div className="my-4 flex justify-between text-lg">
            <span>Total final</span>
            <strong>{money.format(totalPrice)}</strong>
          </div>
          <Link
            className="mt-6 block bg-text px-5 py-4 text-center text-[.78rem] font-semibold text-white"
            to="/checkout"
          >
            Continuar con la compra
          </Link>
        </aside>
      </div>
    </div>
  );
}

export default Cart;
