import React from "react";

function Loader({ message = "Cargando..." }) {
  return (
    <div
      className="flex min-h-65 items-center justify-center gap-3 text-[#6d695e]"
      role="status"
    >
      <span className="h-3 w-3 animate-pulse rounded-full bg-accent" />
      {message}
    </div>
  );
}

export default Loader;
