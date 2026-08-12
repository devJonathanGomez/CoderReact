import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { categories } from "../../constants/categories";
import { getProducts } from "../../services/products";
import Loader from "../Loader";
import ItemList from "./ItemList";

function ItemListContainer() {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const categoryName = categories.find(
    (category) => category.id === categoryId,
  )?.label;

  useEffect(() => {
    setLoading(true);
    setError("");
    getProducts(categoryId)
      .then(setProducts)
      .catch(() =>
        setError("No pudimos cargar el catálogo. Intentá nuevamente."),
      )
      .finally(() => setLoading(false));
  }, [categoryId]);

  const sortedProducts = useMemo(() => {
    const result = [...products];

    switch (sortBy) {
      case "name-asc":
        return result.sort((first, second) => first.title.localeCompare(second.title, "es"));
      case "name-desc":
        return result.sort((first, second) => second.title.localeCompare(first.title, "es"));
      case "price-asc":
        return result.sort((first, second) => first.price - second.price);
      case "price-desc":
        return result.sort((first, second) => second.price - first.price);
      default:
        return result;
    }
  }, [products, sortBy]);

  return (
    <div className="mx-auto w-[calc(100%-48px)] max-w-290 py-12 md:py-18">
      <section className="mb-14 max-w-167.5">
        <p className="mb-3 font-mono text-[.7rem] uppercase tracking-[.08em] text-accent">
          COLECCIÓN 2026
        </p>
        <h1 className="mb-4 font-serif text-5xl leading-[.98] tracking-[-.055em] md:text-7xl">
          {categoryName ?? "Diseño para los días normales."}
        </h1>
        <span className="block max-w-110 leading-relaxed text-[#6d695e]">
          {categoryName
            ? `Una selección de ${categoryName.toLowerCase()} para tu casa.`
            : "Objetos con presencia tranquila, pensados para acompañar."}
        </span>
      </section>
      <div className="mb-7 flex flex-col gap-2 border-y border-[#d9d4ca] py-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-mono text-[.7rem] uppercase tracking-[.08em] text-[#777167]">
          {products.length} productos
        </span>
        <label className="flex items-center gap-3 text-sm text-[#69665d]">
          Ordenar por
          <select
            className="border border-[#c9c1b3] bg-background px-3 py-2 text-text outline-accent"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
          >
            <option value="default">Predeterminado</option>
            <option value="name-asc">Nombre: A-Z</option>
            <option value="name-desc">Nombre: Z-A</option>
            <option value="price-asc">Precio: menor a mayor</option>
            <option value="price-desc">Precio: mayor a menor</option>
          </select>
        </label>
      </div>
      {loading ? (
        <Loader message="Buscando objetos especiales..." />
      ) : error ? (
        <p className="text-[#a1362f]">{error}</p>
      ) : (
        <ItemList products={sortedProducts} />
      )}
    </div>
  );
}

export default ItemListContainer;
