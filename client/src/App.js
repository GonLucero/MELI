import React, { useState, useEffect } from "react";
import "./Shop.css";
import ProductArt from "./ProductArt";
const products = [
  ["Notebook Pro 14", "Computación", 1250000, "▱", "#b9c7d8"],
  ["Auriculares Studio", "Audio", 145000, "Ω", "#b4b2ce"],
  ["Smartphone Nova", "Celulares", 580000, "▯", "#a8c0ae"],
  ["Monitor 27 pulgadas", "Computación", 360000, "▣", "#d6bba2"],
  ["Parlante portátil", "Audio", 89000, "◉", "#c9b1b3"],
  ["Teclado mecánico", "Computación", 120000, "▦", "#b4c3c2"],
  ["Cámara compacta", "Fotografía", 420000, "▣", "#c3bdad"],
  ["Auriculares inalámbricos", "Audio", 75000, "◡", "#c6b8d0"],
].map(([name, category, price, art, color], id) => ({
  id,
  name,
  category,
  price,
  art,
  color,
}));
const money = (n) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(n);
export default function App() {
  const [query, setQuery] = useState(""),
    [category, setCategory] = useState("Todas"),
    [sort, setSort] = useState("default"),
    [selected, setSelected] = useState(null),
    [cart, setCart] = useState([]),
    [cartOpen, setCartOpen] = useState(false);
  useEffect(() => {
    function close(e) {
      if (e.key === "Escape") {
        setSelected(null);
        setCartOpen(false);
      }
    }
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, []);
  const visible = products
    .filter(
      (p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) &&
        (category === "Todas" || p.category === category),
    )
    .sort((a, b) =>
      sort === "low"
        ? a.price - b.price
        : sort === "high"
          ? b.price - a.price
          : a.id - b.id,
    );
  function add(p) {
    setCart([...cart, p]);
    setSelected(null);
    setCartOpen(true);
  }
  return (
    <div className="shop">
      <div className="demo-note">
        Proyecto de portfolio · catálogo y precios ilustrativos · sin compras
        reales
      </div>
      <header>
        <a href={process.env.PUBLIC_URL || "/"} className="shop-brand">
          meli<span> / challenge</span>
        </a>
        <label className="shop-search">
          <input
            aria-label="Buscar productos"
            placeholder="¿Qué estás buscando?"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <span>⌕</span>
        </label>
        <button onClick={() => setCartOpen(true)}>Bolsa ({cart.length})</button>
      </header>
      <main>
        <section className="shop-hero">
          <div>
            <p>DISEÑADO PARA TU DÍA A DÍA</p>
            <h1>
              Encontrá eso
              <br />
              que hace la diferencia.
            </h1>
            <p>
              Tecnología, ideas y nuevos favoritos.
              <br />
              Explorá nuestra selección de demostración.
            </p>
            <a href="#catalog">Explorar productos ↓</a>
          </div>
          <div className="hero-object" aria-hidden="true">
            <ProductArt kind={1} />
            <small>SOUND / EVERYWHERE</small>
          </div>
        </section>
        <section id="catalog">
          <div className="catalog-heading">
            <h2>
              Elegidos para vos <small>{visible.length} productos</small>
            </h2>
            <select
              aria-label="Ordenar productos"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="default">Destacados</option>
              <option value="low">Menor precio</option>
              <option value="high">Mayor precio</option>
            </select>
          </div>
          <nav className="categories" aria-label="Categorías">
            {["Todas", ...new Set(products.map((p) => p.category))].map((c) => (
              <button
                key={c}
                aria-pressed={category === c}
                className={category === c ? "active" : ""}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </nav>
          <div className="product-grid">
            {visible.map((p) => (
              <article key={p.id}>
                <button
                  className="product-art"
                  style={{ background: p.color }}
                  onClick={() => setSelected(p)}
                  aria-label={`Ver ${p.name}`}
                >
                  <ProductArt kind={p.id} />
                  <small>IMAGEN ILUSTRATIVA</small>
                </button>
                <p className="product-category">{p.category}</p>
                <button className="product-name" onClick={() => setSelected(p)}>
                  {p.name}
                </button>
                <strong>{money(p.price)}</strong>
                <button
                  className="add-product"
                  onClick={() => add(p)}
                  aria-label={`Agregar ${p.name} a la bolsa`}
                >
                  +
                </button>
              </article>
            ))}
          </div>
          {!visible.length && (
            <div className="shop-empty">
              <h3>No encontramos productos</h3>
              <p>Probá otra búsqueda o categoría.</p>
              <button
                onClick={() => {
                  setQuery("");
                  setCategory("Todas");
                }}
              >
                Ver todos
              </button>
            </div>
          )}
        </section>
        <footer>
          <b>meli / challenge</b>
          <span>
            Demo independiente. No es el sitio oficial de Mercado Libre.
          </span>
          <a href="https://github.com/GonLucero/MELI">Ver código ↗</a>
        </footer>
      </main>
      {selected && (
        <div className="shop-backdrop" onClick={() => setSelected(null)}>
          <section
            role="dialog"
            aria-modal="true"
            aria-label={selected.name}
            className="product-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close"
              autoFocus
              onClick={() => setSelected(null)}
            >
              Cerrar ×
            </button>
            <div className="detail-art" style={{ background: selected.color }}>
              <ProductArt kind={selected.id} />
            </div>
            <div>
              <p>{selected.category} / Demo</p>
              <h2>{selected.name}</h2>
              <strong>{money(selected.price)}</strong>
              <p>
                Producto y precio de ejemplo para recorrer la experiencia de
                búsqueda y selección. La bolsa es una simulación y no procesa
                pagos.
              </p>
              <button className="shop-primary" onClick={() => add(selected)}>
                Agregar a la bolsa
              </button>
            </div>
          </section>
        </div>
      )}
      {cartOpen && (
        <div className="shop-backdrop" onClick={() => setCartOpen(false)}>
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Tu bolsa"
            className="bag"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              autoFocus
              className="close"
              onClick={() => setCartOpen(false)}
            >
              Cerrar ×
            </button>
            <h2>
              Tu bolsa <small>({cart.length})</small>
            </h2>
            <p>Simulación · no se realiza ninguna compra.</p>
            {!cart.length && <p>Agregá un producto para empezar.</p>}
            {cart.map((p, i) => (
              <div className="bag-row" key={i}>
                <span>
                  {p.name}
                  <small>{money(p.price)}</small>
                </span>
                <button
                  aria-label={`Quitar ${p.name}`}
                  onClick={() =>
                    setCart(cart.filter((_, index) => index !== i))
                  }
                >
                  ×
                </button>
              </div>
            ))}
            <div className="bag-total">
              Total{" "}
              <strong>
                {money(cart.reduce((sum, p) => sum + p.price, 0))}
              </strong>
            </div>
            <button className="shop-primary" onClick={() => setCartOpen(false)}>
              Seguir explorando
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
