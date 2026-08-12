import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { createOrder } from "../../services/orders";
import { isValidPhone, isValidEmail } from "../../services/validation";

function CheckoutForm() {
  const { cart, totalPrice, clearCart } = useCart();
  const [buyer, setBuyer] = useState({ name: "", phone: "", email: "" });
  const [orderId, setOrderId] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const updateField = (event) =>
    setBuyer((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!cart.length) return;
    setError("");
    // Validar teléfono y email antes de enviar
    if (!isValidPhone(buyer.phone)) {
      setError("Teléfono inválido. Usá +cccnúmero o solo dígitos (ej. +541112345678 o 112345678).");
      return;
    }
    if (!isValidEmail(buyer.email)) {
      setError("Correo electrónico inválido. Usá el formato ejemplo@dominio.com");
      return;
    }
    setSubmitting(true);
    try {
      const id = await createOrder({
        buyer,
        items: cart.map(({ id: productId, title, price, quantity }) => ({
          productId,
          title,
          price,
          quantity,
        })),
        total: totalPrice,
      });
      setOrderId(id);
      clearCart();
    } catch (err) {
      if (err && err.code === "INSUFFICIENT_STOCK") {
        setError("No hay stock suficiente para algunos productos. Actualizá el carrito e intentá de nuevo.");
      } else {
        setError("No pudimos registrar tu compra. Intentá nuevamente.");
        console.log(err);
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (orderId)
    return (
      <div className="mx-auto flex min-h-90 w-[calc(100%-48px)] max-w-290 flex-col items-center justify-center gap-5 py-12 text-center">
        <p className="font-mono text-[.7rem] uppercase tracking-[.08em] text-accent">
          ¡GRACIAS!
        </p>
        <h1 className="font-serif text-5xl tracking-[-.055em]">
          Tu compra fue confirmada.
        </h1>
        <span>Guardamos tu orden con el identificador:</span>
        <code className="bg-surface px-5 py-4 font-mono">{orderId}</code>
        <Link
          className="bg-text px-5 py-4 text-[.78rem] font-semibold text-white"
          to="/"
        >
          Volver al catálogo
        </Link>
      </div>
    );
  if (!cart.length)
    return (
      <div className="mx-auto flex min-h-90 w-[calc(100%-48px)] max-w-290 flex-col items-center justify-center gap-5 py-12 text-center text-lg">
        <p>Necesitás agregar productos antes de continuar.</p>
        <Link
          className="bg-text px-5 py-4 text-[.78rem] font-semibold text-white"
          to="/"
        >
          Explorar catálogo
        </Link>
      </div>
    );

  return (
    <div className="mx-auto w-[calc(100%-48px)] max-w-240 py-12 md:py-18">
      <header className="mb-10">
        <p className="mb-3 font-mono text-[.7rem] uppercase tracking-[.08em] text-accent">
          UN ÚLTIMO PASO
        </p>
        <h1 className="font-serif text-5xl leading-none tracking-[-.055em] md:text-6xl">
          Finalizar compra
        </h1>
      </header>
      <form className="grid max-w-132.5 gap-5" onSubmit={handleSubmit}>
        <label className="grid gap-2 text-[.8rem] font-semibold">
          Nombre completo
          <input
            className="w-full border border-[#c9c1b3] bg-transparent p-3 outline-accent"
            name="name"
            required
            value={buyer.name}
            onChange={updateField}
          />
        </label>
        <label className="grid gap-2 text-[.8rem] font-semibold">
          Teléfono
          <input
            className="w-full border border-[#c9c1b3] bg-transparent p-3 outline-accent"
            name="phone"
            type="tel"
            required
            value={buyer.phone}
            onChange={updateField}
          />
        </label>
        <label className="grid gap-2 text-[.8rem] font-semibold">
          Correo electrónico
          <input
            className="w-full border border-[#c9c1b3] bg-transparent p-3 outline-accent"
            name="email"
            type="email"
            required
            value={buyer.email}
            onChange={updateField}
          />
        </label>
        {error && <p className="text-[#a1362f]">{error}</p>}
        <button
          className="bg-text px-5 py-4 text-[.78rem] font-semibold tracking-[.02em] text-white disabled:cursor-wait disabled:opacity-60"
          disabled={submitting}
        >
          {submitting ? "Confirmando compra..." : "Confirmar compra"}
        </button>
      </form>
    </div>
  );
}

export default CheckoutForm;
