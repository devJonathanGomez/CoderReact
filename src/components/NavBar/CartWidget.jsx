import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

function CartWidget() {
  const { totalUnits } = useCart();
  return (
    <Link
      className="flex min-w-15.5 items-center justify-center gap-2 border border-text px-3 py-2 font-mono text-[.72rem] uppercase"
      to="/cart"
      aria-label={`Carrito con ${totalUnits} productos`}
    >
      <span aria-hidden="true">Bag</span>
      {totalUnits > 0 && (
        <b className="grid h-4.5 w-4.5 place-items-center rounded-full bg-[#d45537] text-[.65rem] text-white">
          {totalUnits}
        </b>
      )}
    </Link>
  );
}

export default CartWidget;
