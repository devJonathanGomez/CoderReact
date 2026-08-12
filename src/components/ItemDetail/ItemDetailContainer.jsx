import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { getProduct } from "../../services/products";
import Loader from "../Loader";
import ItemDetail from "./ItemDetail";

function ItemDetailContainer() {
  const { itemId } = useParams();
  const { addItem, getItemQuantity } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");
  const alreadyInCart = product ? getItemQuantity(product.id) : 0;
  const availableStock = product
    ? Math.max(product.stock - alreadyInCart, 0)
    : 0;

  useEffect(() => {
    setLoading(true);
    setError("");
    setQuantity(1);
    getProduct(itemId)
      .then((result) =>
        result
          ? setProduct(result)
          : setError("El producto que buscás no existe."),
      )
      .catch(() => setError("No pudimos cargar este producto."))
      .finally(() => setLoading(false));
  }, [itemId]);

  if (loading)
    return (
      <div className="mx-auto w-[calc(100%-48px)] max-w-290 py-12 md:py-18">
        <Loader message="Cargando detalle..." />
      </div>
    );
  if (error)
    return (
      <div className="mx-auto flex min-h-90 w-[calc(100%-48px)] max-w-290 flex-col items-center justify-center gap-5 py-12 text-center text-lg">
        <p>{error}</p>
        <Link
          className="bg-text px-5 py-4 text-[.78rem] font-semibold text-white"
          to="/"
        >
          Volver al catálogo
        </Link>
      </div>
    );

  return (
    <div className="mx-auto w-[calc(100%-48px)] max-w-290 py-12 md:py-18">
      <ItemDetail
        product={{ ...product, stock: availableStock }}
        quantity={quantity}
        onDecrease={() => setQuantity((value) => Math.max(1, value - 1))}
        onIncrease={() =>
          setQuantity((value) => Math.min(availableStock, value + 1))
        }
        onAdd={() => addItem(product, quantity)}
        added={alreadyInCart > 0}
        cartQuantity={alreadyInCart}
      />
    </div>
  );
}

export default ItemDetailContainer;
