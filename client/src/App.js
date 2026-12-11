import React, { useEffect, useState } from "react";
import {
  BrowserRouter,
  Link,
  useNavigate,
  useLocation,
  useParams,
} from "react-router-dom";
import "./Original.css";
const categories = {
  beauty: "Belleza",
  fragrances: "Perfumes",
  furniture: "Muebles",
  groceries: "Alimentos",
  laptops: "Notebooks",
  smartphones: "Celulares",
  tablets: "Tablets",
  "mobile-accessories": "Accesorios para celulares",
  "mens-shoes": "Calzado de hombre",
  "womens-shoes": "Calzado de mujer",
  "mens-shirts": "Ropa de hombre",
  "womens-dresses": "Vestidos",
  "skin-care": "Cuidado personal",
  "sports-accessories": "Deportes",
  "kitchen-accessories": "Cocina",
  "home-decoration": "Decoración",
  sunglasses: "Anteojos",
  "mens-watches": "Relojes de hombre",
  "womens-watches": "Relojes de mujer",
  "womens-bags": "Carteras",
  "womens-jewellery": "Joyería",
  vehicle: "Vehículos",
  motorcycle: "Motos",
  tops: "Remeras",
};
const API = (process.env.REACT_APP_API_URL || "").replace(/\/$/, "");
export const toPesos = (p) =>
  p.currency === "ARS" ? Number(p.price) : Number(p.price) * 1500;
const price = (p) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(toPesos(p));
export function matchesProduct(product, query) {
  return `${product.title} ${product.brand || ""} ${product.category} ${categories[product.category] || ""}`
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .includes(
      query
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, ""),
    );
}
function Store() {
  const navigate = useNavigate(),
    location = useLocation(),
    params = useParams();
  const query = new URLSearchParams(location.search).get("search") || "";
  const [input, setInput] = useState(query),
    [products, setProducts] = useState([]),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(""),
    [refresh, setRefresh] = useState(0),
    [page, setPage] = useState(1),
    [category, setCategory] = useState("Todas"),
    [sort, setSort] = useState("default"),
    [filtersOpen, setFiltersOpen] = useState(false);
  useEffect(() => {
    setInput(query);
    setPage(1);
  }, [query]);
  const requestURL = API
    ? `${API}/items?search=${encodeURIComponent(query)}`
    : "https://dummyjson.com/products?limit=0";
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timeout = setTimeout(() => controller.abort(), 15000);
    setLoading(true);
    setError("");
    fetch(requestURL, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then((data) => {
        if (!active) return;
        const rows =
          data.products ||
          data.items?.map((p) => ({
            id: p.id,
            title: p.title,
            price: p.price.amount,
            currency: "ARS",
            thumbnail: p.picture,
            images: [p.picture],
            category: "Productos",
            description: p.description || "",
          }));
        if (!Array.isArray(rows)) throw Error();
        setProducts(rows);
      })
      .catch(() => {
        if (active)
          setError("No pudimos cargar los productos. Volvé a intentar.");
      })
      .finally(() => {
        clearTimeout(timeout);
        if (active) setLoading(false);
      });
    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [refresh, requestURL]);
  const selectedId =
    location.pathname.match(/^\/items\/([^/]+)$/)?.[1] || params.id;
  const selected = selectedId
    ? products.find((p) => String(p.id) === selectedId)
    : null;
  const filtered = products
    .filter(
      (p) =>
        matchesProduct(p, query) &&
        (category === "Todas" || p.category === category),
    )
    .sort((a, b) =>
      sort === "low"
        ? a.price - b.price
        : sort === "high"
          ? b.price - a.price
          : 0,
    );
  const pages = Math.max(1, Math.ceil(filtered.length / 24));
  const categoryCounts = products
    .filter((p) => matchesProduct(p, query))
    .reduce(
      (counts, p) => ({
        ...counts,
        [p.category]: (counts[p.category] || 0) + 1,
      }),
      {},
    );
  const categoryList = Object.keys(categoryCounts).sort((a, b) =>
    (categories[a] || a).localeCompare(categories[b] || b),
  );
  const showList = !selectedId;
  return (
    <div className="meli-original">
      <header className="meli-header">
        <div>
          <Link to="/" aria-label="Inicio">
            <img
              src="https://http2.mlstatic.com/frontend-assets/ml-web-navigation/ui-navigation/5.21.16/mercadolibre/logo__large_plus@2x.png"
              alt="Mercado Libre"
            />
          </Link>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setCategory("Todas");
              navigate(`/items?search=${encodeURIComponent(input.trim())}`);
            }}
          >
            <input
              aria-label="Buscar productos"
              placeholder="Nunca dejes de buscar"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button aria-label="Buscar" type="submit">
              ⌕
            </button>
          </form>
        </div>
      </header>
      {location.pathname === "/" && !query && (
        <div className="meli-home-banner">
          <img
            src="https://http2.mlstatic.com/storage/homes-korriban/assets/images/exhibitors/fallbacks/es-desktop.jpg"
            alt="Encontrá lo que estás buscando"
            onError={(e) => {
              e.currentTarget.hidden = true;
            }}
          />
        </div>
      )}
      <main>
        <nav className="meli-breadcrumb">
          <Link to="/">Inicio</Link>
          <span>›</span>
          {selected ? (
            <>
              <Link to={`/items?search=${encodeURIComponent(query)}`}>
                Productos
              </Link>
              <span>›</span>
              <span>{categories[selected.category] || selected.category}</span>
            </>
          ) : (
            <span>{query || "Todos los productos"}</span>
          )}
        </nav>
        {loading ? (
          <div role="status" className="meli-message">
            Cargando productos…
          </div>
        ) : error ? (
          <div role="alert" className="meli-message">
            <p>{error}</p>
            <button onClick={() => setRefresh((r) => r + 1)}>Reintentar</button>
          </div>
        ) : showList ? (
          <>
            <div className="meli-result-heading">
              <h1>
                {query || "Todos los productos"}
                <small>{filtered.length} resultados</small>
              </h1>
              <div className="meli-sort">
                <label htmlFor="product-sort">Ordenar por</label>
                <select
                  id="product-sort"
                  aria-label="Ordenar productos"
                  value={sort}
                  onChange={(e) => {
                    setSort(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="default">Más relevantes</option>
                  <option value="low">Menor precio</option>
                  <option value="high">Mayor precio</option>
                </select>
              </div>
            </div>
            <div className="meli-list-layout">
              <aside className="meli-facets" aria-label="Filtros de productos">
                <h2>Categorías</h2>
                <button
                  className="mobile-filter-toggle"
                  aria-expanded={filtersOpen}
                  aria-controls="product-categories"
                  onClick={() => setFiltersOpen(!filtersOpen)}
                >
                  Categorías <span>{filtersOpen ? "−" : "+"}</span>
                </button>
                <div
                  id="product-categories"
                  className={`category-list ${filtersOpen ? "open" : ""}`}
                  role="group"
                  aria-label="Filtrar por categoría"
                >
                  <button
                    aria-pressed={category === "Todas"}
                    onClick={() => {
                      setCategory("Todas");
                      setPage(1);
                      setFiltersOpen(false);
                    }}
                  >
                    Todas las categorías{" "}
                    <span>
                      {Object.values(categoryCounts).reduce((a, b) => a + b, 0)}
                    </span>
                  </button>
                  {categoryList.map((c) => (
                    <button
                      key={c}
                      aria-pressed={category === c}
                      onClick={() => {
                        setCategory(c);
                        setPage(1);
                        setFiltersOpen(false);
                      }}
                    >
                      {categories[c] || c}
                      <span>{categoryCounts[c]}</span>
                    </button>
                  ))}
                </div>
              </aside>
              <div className="meli-result-body">
                {category !== "Todas" && (
                  <button
                    className="active-category"
                    onClick={() => {
                      setCategory("Todas");
                      setPage(1);
                    }}
                  >
                    {categories[category] || category}
                    <span>×</span>
                  </button>
                )}
                <section className="meli-results" aria-label="Resultados">
                  {filtered.slice((page - 1) * 24, page * 24).map((p) => (
                    <article key={p.id}>
                      <Link
                        className="meli-product-image"
                        to={`/items/${p.id}${query ? `?search=${encodeURIComponent(query)}` : ""}`}
                      >
                        <img
                          loading="lazy"
                          src={p.thumbnail || p.images?.[0]}
                          alt={p.title}
                        />
                      </Link>
                      <div>
                        <Link
                          to={`/items/${p.id}${query ? `?search=${encodeURIComponent(query)}` : ""}`}
                        >
                          <h2>{p.title}</h2>
                        </Link>
                        <strong>{price(p)}</strong>
                        <p>{categories[p.category] || p.category}</p>
                      </div>
                      <span className="meli-brand">{p.brand}</span>
                    </article>
                  ))}
                </section>
                {!filtered.length && (
                  <div className="meli-message">
                    <h2>No encontramos resultados</h2>
                    <p>Probá buscar por nombre, marca o categoría.</p>
                    <Link to="/">Ver todos los productos</Link>
                  </div>
                )}
                <nav
                  className="meli-pagination"
                  aria-label="Páginas de productos"
                >
                  <button
                    disabled={page === 1}
                    onClick={() => setPage((p) => p - 1)}
                  >
                    Anterior
                  </button>
                  <span>
                    {page} de {pages}
                  </span>
                  <button
                    disabled={page >= pages}
                    onClick={() => setPage((p) => p + 1)}
                  >
                    Siguiente
                  </button>
                </nav>
              </div>
            </div>
          </>
        ) : selected ? (
          <ProductDetail product={selected} />
        ) : (
          <div className="meli-message">
            <h1>Producto no encontrado</h1>
            <Link to="/">Volver al listado</Link>
          </div>
        )}
      </main>
      <footer>Desarrollado por Gonzalo Lucero</footer>
    </div>
  );
}
function ProductDetail({ product: p }) {
  const [image, setImage] = useState(p.images?.[0] || p.thumbnail);
  useEffect(() => setImage(p.images?.[0] || p.thumbnail), [p]);
  return (
    <section className="meli-detail">
      <div className="meli-gallery">
        <img className="meli-main-image" src={image} alt={p.title} />
        <div>
          {(p.images || [p.thumbnail]).map((src, index) => (
            <button
              aria-label={`Imagen ${index + 1}`}
              aria-pressed={image === src}
              key={src}
              onClick={() => setImage(src)}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>
        <h2>Descripción del producto</h2>
        <p>{p.description}</p>
      </div>
      <aside>
        <p>{categories[p.category] || p.category}</p>
        <h1>{p.title}</h1>
        {p.brand && <span>{p.brand}</span>}
        <strong>{price(p)}</strong>
        {p.stock !== undefined && <p>Stock disponible: {p.stock}</p>}
        {p.rating && <p>Calificación: {p.rating} / 5</p>}
        <dl>
          {p.warrantyInformation && (
            <>
              <dt>Garantía</dt>
              <dd>{p.warrantyInformation}</dd>
            </>
          )}
          {p.dimensions && (
            <>
              <dt>Dimensiones</dt>
              <dd>
                {p.dimensions.width} × {p.dimensions.height} ×{" "}
                {p.dimensions.depth} cm
              </dd>
            </>
          )}
        </dl>
      </aside>
    </section>
  );
}
export default function App() {
  return (
    <BrowserRouter basename={process.env.PUBLIC_URL || "/"}>
      <Store />
    </BrowserRouter>
  );
}
