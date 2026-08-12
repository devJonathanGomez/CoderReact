import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { categories } from "../../constants/categories";
import CartWidget from "./CartWidget";

function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="relative mx-auto flex min-h-17.5 w-[min(1260px,calc(100%-48px))] items-center justify-between gap-3 border-b border-[#d9d4ca] py-4">
      <Link
        className="font-serif text-[1.75rem] font-semibold tracking-[-.07em]"
        to="/"
      >
        NOVA
        <span className="ml-1 font-sans text-[.85rem] tracking-[-.06em]">
          home
        </span>
      </Link>
      <button
        type="button"
        className="ml-auto flex h-10 w-10 flex-col items-center justify-center gap-1.25 p-2 md:hidden"
        onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        aria-label={
          isMenuOpen ? "Cerrar menú de categorías" : "Abrir menú de categorías"
        }
        aria-expanded={isMenuOpen}
        aria-controls="category-menu"
      >
        <span
          className={`h-px w-5.5 bg-text transition ${isMenuOpen ? "translate-y-1.5 rotate-45" : ""}`}
        />
        <span
          className={`h-px w-5.5 bg-text transition ${isMenuOpen ? "opacity-0" : ""}`}
        />
        <span
          className={`h-px w-5.5 bg-text transition ${isMenuOpen ? "-translate-y-1.5 -rotate-45" : ""}`}
        />
      </button>
      <nav
        id="category-menu"
        className={`${isMenuOpen ? "flex" : "hidden"} absolute left-0 right-0 top-full z-10 flex-col gap-4 border-b border-[#d9d4ca] bg-background px-6 py-5 text-[.9rem] shadow-[0_15px_22px_rgba(37,36,31,.08)] md:static md:flex md:flex-row md:gap-6 md:border-0 md:bg-transparent md:p-0 md:text-[.8rem] md:shadow-none`}
        aria-label="Navegación principal"
      >
        <NavLink
          className={({ isActive }) =>
            `${isActive ? "border-b border-text text-text" : "text-[#69665d]"} w-fit pb-1`
          }
          to="/"
          end
          onClick={closeMenu}
        >
          Todo
        </NavLink>
        {categories.map((category) => (
          <NavLink
            className={({ isActive }) =>
              `${isActive ? "border-b border-text text-text" : "text-[#69665d]"} w-fit pb-1`
            }
            key={category.id}
            to={`/category/${category.id}`}
            onClick={closeMenu}
          >
            {category.label}
          </NavLink>
        ))}
      </nav>
      <CartWidget />
    </header>
  );
}

export default NavBar;
