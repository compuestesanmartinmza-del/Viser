import { useState, useCallback } from "react";

// ─── Estilos ──────────────────────────────────────────────────────────────────
const styles = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Nunito:wght@400;600;700;800&display=swap');

:root {
  --black: #0d0d0d;
  --dark: #1a1a1a;
  --card-bg: #222222;
  --surface: #2b2b2b;
  --yellow: #f5c518;
  --yellow-dark: #d4a900;
  --red: #e63b2e;
  --white: #f5f0e8;
  --gray: #888;
  --radius: 12px;
  --radius-lg: 20px;
  --shadow: 0 4px 20px rgba(0,0,0,0.4);
  --transition: 0.2s ease;
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body { font-family: 'Nunito', sans-serif; background: var(--black); color: var(--white); }

.app { display: flex; flex-direction: column; min-height: 100vh; background: var(--black); font-family: 'Nunito', sans-serif; color: var(--white); }

/* Header */
.header { background: var(--dark); position: sticky; top: 0; z-index: 100; border-bottom: 3px solid var(--yellow); box-shadow: 0 2px 12px rgba(0,0,0,0.5); }
.header-inner { max-width: 900px; margin: 0 auto; padding: 12px 16px; display: flex; align-items: center; justify-content: space-between; }
.brand { display: flex; align-items: center; gap: 10px; }
.brand-logo { font-size: 2rem; line-height: 1; }
.brand-name { font-family: 'Bebas Neue', sans-serif; font-size: 1.8rem; letter-spacing: 2px; color: var(--yellow); line-height: 1; }
.brand-tag { font-size: 0.7rem; color: var(--gray); font-weight: 600; letter-spacing: 1px; text-transform: uppercase; }
.header-actions { display: flex; gap: 8px; align-items: center; }
.btn-cart { position: relative; background: var(--yellow); color: var(--black); border: none; border-radius: 50px; padding: 8px 16px; font-size: 1.1rem; font-weight: 800; cursor: pointer; transition: var(--transition); font-family: 'Nunito', sans-serif; }
.btn-cart:hover { background: var(--yellow-dark); transform: scale(1.05); }
.cart-badge { position: absolute; top: -6px; right: -6px; background: var(--red); color: white; border-radius: 50%; width: 20px; height: 20px; font-size: 0.7rem; font-weight: 800; display: flex; align-items: center; justify-content: center; }
.btn-admin { background: transparent; border: 1px solid var(--surface); color: var(--gray); border-radius: 8px; padding: 8px 10px; font-size: 1rem; cursor: pointer; transition: var(--transition); }
.btn-admin:hover { border-color: var(--gray); color: var(--white); }

/* Main */
.main { max-width: 900px; margin: 0 auto; padding: 0 16px 120px; width: 100%; }
.hero { padding: 28px 0 16px; text-align: center; }
.hero-title { font-family: 'Bebas Neue', sans-serif; font-size: clamp(2rem, 6vw, 3rem); letter-spacing: 3px; color: var(--white); }
.hero-sub { color: var(--gray); font-size: 0.9rem; margin-top: 4px; font-weight: 600; }

/* Category Tabs */
.category-tabs { display: flex; gap: 8px; overflow-x: auto; padding: 16px 0 8px; scrollbar-width: none; }
.category-tabs::-webkit-scrollbar { display: none; }
.cat-tab { flex-shrink: 0; background: var(--dark); border: 2px solid var(--surface); color: var(--gray); border-radius: 50px; padding: 7px 18px; font-size: 0.85rem; font-weight: 700; cursor: pointer; transition: var(--transition); font-family: 'Nunito', sans-serif; }
.cat-tab:hover { border-color: var(--yellow); color: var(--yellow); }
.cat-tab--active { background: var(--yellow); border-color: var(--yellow); color: var(--black); }

/* Menu Grid */
.menu-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 16px; padding: 12px 0; }
.empty-cat { color: var(--gray); text-align: center; padding: 40px 0; grid-column: 1/-1; }

/* Menu Card */
.menu-card { background: var(--card-bg); border-radius: var(--radius-lg); overflow: hidden; box-shadow: var(--shadow); transition: transform var(--transition), box-shadow var(--transition); border: 1px solid #333; display: flex; flex-direction: column; }
.menu-card:hover { transform: translateY(-3px); box-shadow: 0 8px 30px rgba(0,0,0,0.5); }
.menu-card.unavailable { opacity: 0.5; }
.card-img-wrap { position: relative; height: 175px; overflow: hidden; }
.card-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s ease; }
.menu-card:hover .card-img { transform: scale(1.05); }
.unavailable-badge, .combo-badge { position: absolute; top: 10px; right: 10px; border-radius: 6px; font-size: 0.7rem; font-weight: 800; padding: 3px 8px; text-transform: uppercase; letter-spacing: 1px; }
.unavailable-badge { background: var(--red); color: white; }
.combo-badge { background: var(--yellow); color: var(--black); }
.card-body { padding: 14px; display: flex; flex-direction: column; gap: 6px; flex: 1; }
.card-name { font-weight: 800; font-size: 1rem; color: var(--white); line-height: 1.2; }
.card-desc { font-size: 0.8rem; color: var(--gray); line-height: 1.4; flex: 1; }
.card-footer { display: flex; align-items: center; justify-content: space-between; margin-top: 8px; }
.card-price { font-family: 'Bebas Neue', sans-serif; font-size: 1.4rem; color: var(--yellow); letter-spacing: 1px; }

/* Qty Controls */
.qty-control { display: flex; align-items: center; gap: 6px; }
.qty-btn { width: 30px; height: 30px; border-radius: 50%; border: 2px solid var(--surface); background: var(--surface); color: var(--white); font-size: 1rem; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: var(--transition); line-height: 1; font-family: 'Nunito', sans-serif; }
.qty-btn:hover { border-color: var(--yellow); color: var(--yellow); }
.qty-btn--add { border-color: var(--yellow); background: var(--yellow); color: var(--black); }
.qty-btn--add:hover { background: var(--yellow-dark); }
.qty-btn--del { border-color: #444; font-size: 0.8rem; }
.qty-btn--del:hover { border-color: var(--red); color: var(--red); }
.qty-num { font-weight: 800; font-size: 1rem; min-width: 20px; text-align: center; }
.btn-add { background: var(--yellow); color: var(--black); border: none; border-radius: 50px; padding: 6px 16px; font-weight: 800; font-size: 0.85rem; cursor: pointer; transition: var(--transition); font-family: 'Nunito', sans-serif; }
.btn-add:hover { background: var(--yellow-dark); transform: scale(1.04); }

/* Floating Cart */
.floating-cart { position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); background: var(--yellow); color: var(--black); border: none; border-radius: 50px; padding: 14px 28px; font-weight: 800; font-size: 1rem; cursor: pointer; box-shadow: 0 4px 20px rgba(245,197,24,0.4); z-index: 90; white-space: nowrap; transition: transform var(--transition), box-shadow var(--transition); font-family: 'Nunito', sans-serif; animation: popIn 0.3s ease; }
.floating-cart:hover { transform: translateX(-50%) scale(1.04); box-shadow: 0 6px 28px rgba(245,197,24,0.5); }
@keyframes popIn { from { opacity: 0; transform: translateX(-50%) translateY(20px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }

/* Cart Drawer */
.drawer-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.6); z-index: 200; opacity: 0; pointer-events: none; transition: opacity 0.3s; backdrop-filter: blur(2px); }
.drawer-overlay.show { opacity: 1; pointer-events: all; }
.cart-drawer { position: fixed; right: -440px; top: 0; bottom: 0; width: 100%; max-width: 420px; background: var(--dark); z-index: 201; transition: right 0.35s cubic-bezier(0.4,0,0.2,1); display: flex; flex-direction: column; box-shadow: -4px 0 30px rgba(0,0,0,0.5); }
.cart-drawer.open { right: 0; }
.drawer-header { padding: 18px 16px; border-bottom: 2px solid var(--surface); display: flex; justify-content: space-between; align-items: center; }
.drawer-title { font-family: 'Bebas Neue', sans-serif; font-size: 1.5rem; letter-spacing: 2px; color: var(--yellow); }
.drawer-close { background: var(--surface); border: none; color: var(--white); width: 32px; height: 32px; border-radius: 50%; cursor: pointer; font-size: 0.9rem; display: flex; align-items: center; justify-content: center; transition: var(--transition); }
.drawer-close:hover { background: var(--red); }
.cart-empty { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; color: var(--gray); font-size: 1rem; font-weight: 600; }
.cart-empty span { font-size: 0.85rem; }
.cart-list { flex: 1; overflow-y: auto; padding: 12px 16px; display: flex; flex-direction: column; gap: 12px; list-style: none; }
.cart-item { display: flex; align-items: center; gap: 10px; background: var(--card-bg); border-radius: var(--radius); padding: 10px; }
.cart-item-img { width: 52px; height: 52px; object-fit: cover; border-radius: 8px; flex-shrink: 0; }
.cart-item-info { flex: 1; min-width: 0; }
.cart-item-name { font-weight: 700; font-size: 0.85rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.cart-item-price { font-size: 0.75rem; color: var(--gray); margin-top: 2px; }
.cart-item-controls { display: flex; align-items: center; gap: 4px; flex-shrink: 0; }
.cart-subtotal { padding: 12px 16px; border-top: 1px solid var(--surface); display: flex; justify-content: space-between; font-weight: 700; font-size: 1rem; color: var(--gray); }

/* Buttons */
.btn-checkout { margin: 12px 16px; width: calc(100% - 32px); background: var(--yellow); color: var(--black); border: none; border-radius: 50px; padding: 15px; font-weight: 800; font-size: 1rem; cursor: pointer; transition: var(--transition); font-family: 'Nunito', sans-serif; }
.btn-checkout:hover { background: var(--yellow-dark); }
.btn-whatsapp { width: 100%; background: #25d366; color: white; border: none; border-radius: 50px; padding: 16px; font-weight: 800; font-size: 1rem; cursor: pointer; transition: var(--transition); font-family: 'Nunito', sans-serif; margin-top: 8px; }
.btn-whatsapp:hover { background: #1ebe5a; transform: scale(1.02); }

/* Modal */
.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.7); z-index: 300; display: flex; align-items: flex-end; justify-content: center; backdrop-filter: blur(4px); }
.modal { background: var(--dark); border-radius: 20px 20px 0 0; width: 100%; max-width: 560px; max-height: 92vh; display: flex; flex-direction: column; overflow: hidden; animation: slideUp 0.35s cubic-bezier(0.4,0,0.2,1); }
@keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
.modal--admin { max-width: 640px; }
.modal-header { padding: 16px 20px; border-bottom: 2px solid var(--surface); display: flex; justify-content: space-between; align-items: center; flex-shrink: 0; }
.modal-header h2 { font-family: 'Bebas Neue', sans-serif; font-size: 1.4rem; letter-spacing: 2px; color: var(--yellow); }
.modal-body { padding: 20px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; flex: 1; }

/* Fields */
.field-label { font-size: 0.8rem; font-weight: 700; color: var(--gray); text-transform: uppercase; letter-spacing: 1px; margin-top: 4px; }
.field-input { background: var(--surface); border: 1px solid #3a3a3a; border-radius: var(--radius); color: var(--white); padding: 11px 14px; font-size: 0.95rem; font-family: 'Nunito', sans-serif; width: 100%; transition: border-color var(--transition); resize: vertical; }
.field-input:focus { outline: none; border-color: var(--yellow); }

/* Delivery */
.delivery-toggle { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.toggle-btn { padding: 12px 8px; background: var(--surface); border: 2px solid var(--surface); color: var(--gray); border-radius: var(--radius); font-weight: 700; font-size: 0.9rem; cursor: pointer; transition: var(--transition); font-family: 'Nunito', sans-serif; }
.toggle-btn:hover { border-color: var(--yellow); color: var(--white); }
.toggle-btn.active { border-color: var(--yellow); color: var(--yellow); background: rgba(245,197,24,0.1); }

/* Zones */
.zone-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.zone-btn { padding: 12px; background: var(--surface); border: 2px solid var(--surface); color: var(--white); border-radius: var(--radius); cursor: pointer; transition: var(--transition); display: flex; flex-direction: column; align-items: flex-start; gap: 2px; font-family: 'Nunito', sans-serif; }
.zone-btn:hover { border-color: var(--yellow); }
.zone-btn.active { border-color: var(--yellow); background: rgba(245,197,24,0.1); }
.zone-name { font-size: 0.82rem; font-weight: 700; }
.zone-price { font-size: 1rem; font-weight: 800; color: var(--yellow); }

/* Summary & Total */
.summary-box { background: var(--surface); border-radius: var(--radius); padding: 12px; display: flex; flex-direction: column; gap: 6px; }
.summary-row { display: flex; justify-content: space-between; font-size: 0.88rem; color: var(--gray); }
.total-box { background: var(--card-bg); border-radius: var(--radius); padding: 14px; display: flex; flex-direction: column; gap: 8px; border: 1px solid #333; }
.total-row { display: flex; justify-content: space-between; font-size: 0.9rem; color: var(--gray); }
.total-grand { font-size: 1.1rem; font-weight: 800; color: var(--yellow); border-top: 1px solid #3a3a3a; padding-top: 8px; margin-top: 2px; }

/* Admin */
.admin-login { align-items: center; justify-content: center; gap: 16px; min-height: 200px; text-align: center; color: var(--gray); }
.admin-hint { font-size: 0.82rem; color: var(--gray); background: var(--surface); padding: 10px 14px; border-radius: var(--radius); line-height: 1.4; }
.admin-list { display: flex; flex-direction: column; gap: 12px; }
.admin-item { display: flex; gap: 12px; background: var(--card-bg); border-radius: var(--radius); padding: 12px; border: 1px solid #333; }
.admin-thumb { width: 64px; height: 64px; object-fit: cover; border-radius: 8px; flex-shrink: 0; align-self: flex-start; }
.admin-item-fields { flex: 1; display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.admin-item-fields strong { font-size: 0.9rem; font-weight: 800; color: var(--white); }
.admin-toggle-label { display: flex; align-items: center; gap: 8px; font-size: 0.82rem; font-weight: 700; color: var(--gray); cursor: pointer; margin-top: 4px; }
.admin-toggle-label input[type="checkbox"] { accent-color: var(--yellow); width: 16px; height: 16px; cursor: pointer; }
.admin-actions { display: flex; gap: 10px; margin-top: 8px; }
.admin-actions .btn-checkout { margin: 0; width: auto; flex: 1; }
.btn-reset { background: var(--surface); color: var(--gray); border: 1px solid #444; border-radius: 50px; padding: 15px 20px; font-weight: 700; font-size: 0.9rem; cursor: pointer; transition: var(--transition); font-family: 'Nunito', sans-serif; }
.btn-reset:hover { border-color: var(--red); color: var(--red); }

::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--dark); }
::-webkit-scrollbar-thumb { background: var(--surface); border-radius: 3px; }

@media (max-width: 480px) {
  .brand-name { font-size: 1.5rem; }
  .menu-grid { grid-template-columns: 1fr; }
  .floating-cart { font-size: 0.9rem; padding: 12px 20px; width: 90%; text-align: center; }
}
`;

// ─── Data ─────────────────────────────────────────────────────────────────────
const BRAND = {
  name: "Brutal Burger",
  tagline: "Sin rodeos. Solo sabor.",
  phone: "2634733777",
  logo: "🍔",
};

const DELIVERY_ZONES = [
  { zone: 1, label: "Zona 1 – Centro", price: 300 },
  { zone: 2, label: "Zona 2 – Norte", price: 450 },
  { zone: 3, label: "Zona 3 – Sur", price: 600 },
  { zone: 4, label: "Zona 4 – Periferia", price: 800 },
];

const CATEGORIES = ["Hamburguesas", "Papas & Snacks", "Bebidas", "Combos"];

const DEFAULT_MENU = [
  { id: 1, category: "Hamburguesas", name: "Brutal Classic", description: "200g de carne, queso cheddar, lechuga, tomate y salsa especial", price: 2500, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80", available: true },
  { id: 2, category: "Hamburguesas", name: "Double Smash", description: "Doble medallón aplastado, doble cheddar, cebolla caramelizada y pepinillos", price: 3200, image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&q=80", available: true },
  { id: 3, category: "Hamburguesas", name: "BBQ Bacon King", description: "200g de carne, bacon crocante, salsa BBQ ahumada y anillos de cebolla", price: 3500, image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400&q=80", available: true },
  { id: 4, category: "Hamburguesas", name: "Veggie Power", description: "Medallón de vegetales, queso provolone, palta y brotes frescos", price: 2800, image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&q=80", available: true },
  { id: 5, category: "Papas & Snacks", name: "Papas Brutales", description: "Papas fritas crocantes con sal y alioli casero", price: 900, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80", available: true },
  { id: 6, category: "Papas & Snacks", name: "Aros de Cebolla", description: "Anillos rebozados y fritos, crujientes por fuera, tiernos por dentro", price: 950, image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=400&q=80", available: true },
  { id: 7, category: "Papas & Snacks", name: "Nuggets x8", description: "8 nuggets de pollo con salsa a elección: BBQ, ranch o picante", price: 1200, image: "https://images.unsplash.com/photo-1562802378-063ec186a863?w=400&q=80", available: true },
  { id: 8, category: "Bebidas", name: "Coca-Cola 500ml", description: "Coca-Cola clásica bien fría", price: 600, image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&q=80", available: true },
  { id: 9, category: "Bebidas", name: "Agua sin gas", description: "Agua mineral 500ml", price: 400, image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&q=80", available: true },
  { id: 10, category: "Combos", name: "Combo Brutal Classic", description: "Brutal Classic + Papas Brutales + Coca-Cola 500ml", price: 3600, image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=400&q=80", available: true },
  { id: 11, category: "Combos", name: "Combo Double Smash", description: "Double Smash + Papas Brutales + Coca-Cola 500ml", price: 4300, image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=400&q=80", available: true },
];

const ADMIN_PASS = "brutal2024";

// ─── Utils ────────────────────────────────────────────────────────────────────
const fmt = (n) => `$${Number(n).toLocaleString("es-AR")}`;

function getMenu() {
  try {
    const saved = localStorage.getItem("bb_menu");
    return saved ? JSON.parse(saved) : DEFAULT_MENU;
  } catch { return DEFAULT_MENU; }
}

function saveMenu(menu) {
  try { localStorage.setItem("bb_menu", JSON.stringify(menu)); } catch {}
}

// ─── useCart ──────────────────────────────────────────────────────────────────
function useCart() {
  const [items, setItems] = useState([]);

  const addItem = useCallback((product) => {
    setItems((prev) => {
      const ex = prev.find((i) => i.id === product.id);
      if (ex) return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  }, []);

  const removeItem = useCallback((id) => {
    setItems((prev) => {
      const ex = prev.find((i) => i.id === id);
      if (ex && ex.qty > 1) return prev.map((i) => i.id === id ? { ...i, qty: i.qty - 1 } : i);
      return prev.filter((i) => i.id !== id);
    });
  }, []);

  const deleteItem = useCallback((id) => setItems((prev) => prev.filter((i) => i.id !== id)), []);
  const clearCart = useCallback(() => setItems([]), []);
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);

  return { items, addItem, removeItem, deleteItem, clearCart, total, count };
}

// ─── Header ──────────────────────────────────────────────────────────────────
function Header({ cartCount, onCartClick, onAdminClick }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="brand">
          <span className="brand-logo">{BRAND.logo}</span>
          <div>
            <h1 className="brand-name">{BRAND.name}</h1>
            <p className="brand-tag">{BRAND.tagline}</p>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn-admin" onClick={onAdminClick} title="Panel Admin">⚙️</button>
          <button className="btn-cart" onClick={onCartClick}>
            🛒 {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}

// ─── MenuCard ─────────────────────────────────────────────────────────────────
function MenuCard({ product, cartItem, onAdd, onRemove }) {
  const qty = cartItem ? cartItem.qty : 0;
  return (
    <div className={`menu-card ${!product.available ? "unavailable" : ""}`}>
      <div className="card-img-wrap">
        <img src={product.image} alt={product.name} className="card-img" loading="lazy" />
        {!product.available && <div className="unavailable-badge">No disponible</div>}
        {product.category === "Combos" && <div className="combo-badge">COMBO</div>}
      </div>
      <div className="card-body">
        <h3 className="card-name">{product.name}</h3>
        <p className="card-desc">{product.description}</p>
        <div className="card-footer">
          <span className="card-price">{fmt(product.price)}</span>
          {product.available && (
            <div className="qty-control">
              {qty > 0 ? (
                <>
                  <button className="qty-btn" onClick={() => onRemove(product.id)}>−</button>
                  <span className="qty-num">{qty}</span>
                  <button className="qty-btn qty-btn--add" onClick={() => onAdd(product)}>+</button>
                </>
              ) : (
                <button className="btn-add" onClick={() => onAdd(product)}>Agregar</button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Menu ─────────────────────────────────────────────────────────────────────
function Menu({ menu, cart, onAdd, onRemove }) {
  const [activeCat, setActiveCat] = useState("Hamburguesas");
  const filtered = menu.filter((p) => p.category === activeCat);

  return (
    <section>
      <div className="category-tabs">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`cat-tab ${activeCat === cat ? "cat-tab--active" : ""}`}
            onClick={() => setActiveCat(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="menu-grid">
        {filtered.length === 0
          ? <p className="empty-cat">No hay productos en esta categoría.</p>
          : filtered.map((p) => (
            <MenuCard
              key={p.id}
              product={p}
              cartItem={cart.items.find((i) => i.id === p.id)}
              onAdd={onAdd}
              onRemove={onRemove}
            />
          ))
        }
      </div>
    </section>
  );
}

// ─── Cart Drawer ──────────────────────────────────────────────────────────────
function CartDrawer({ cart, open, onClose, onCheckout }) {
  const { items, total, addItem, removeItem, deleteItem } = cart;
  return (
    <>
      <div className={`drawer-overlay ${open ? "show" : ""}`} onClick={onClose} />
      <aside className={`cart-drawer ${open ? "open" : ""}`}>
        <div className="drawer-header">
          <h2 className="drawer-title">Tu pedido 🛒</h2>
          <button className="drawer-close" onClick={onClose}>✕</button>
        </div>
        {items.length === 0 ? (
          <div className="cart-empty"><p>Tu carrito está vacío</p><span>¡Agregá algo rico!</span></div>
        ) : (
          <>
            <ul className="cart-list">
              {items.map((item) => (
                <li key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-img" />
                  <div className="cart-item-info">
                    <p className="cart-item-name">{item.name}</p>
                    <p className="cart-item-price">{fmt(item.price)} c/u</p>
                  </div>
                  <div className="cart-item-controls">
                    <button className="qty-btn" onClick={() => removeItem(item.id)}>−</button>
                    <span className="qty-num">{item.qty}</span>
                    <button className="qty-btn qty-btn--add" onClick={() => addItem(item)}>+</button>
                    <button className="qty-btn qty-btn--del" onClick={() => deleteItem(item.id)}>🗑</button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="cart-subtotal"><span>Subtotal</span><span>{fmt(total)}</span></div>
            <button className="btn-checkout" onClick={onCheckout}>Confirmar pedido →</button>
          </>
        )}
      </aside>
    </>
  );
}

// ─── Checkout Modal ───────────────────────────────────────────────────────────
function CheckoutModal({ cart, onClose }) {
  const [delivery, setDelivery] = useState("pickup");
  const [zone, setZone] = useState(null);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  const zoneData = DELIVERY_ZONES.find((z) => z.zone === zone);
  const deliveryCost = delivery === "delivery" && zoneData ? zoneData.price : 0;
  const grandTotal = cart.total + deliveryCost;

  const handleSend = () => {
    if (!name.trim()) return alert("Por favor ingresá tu nombre.");
    if (delivery === "delivery" && !zone) return alert("Seleccioná tu zona de delivery.");
    if (delivery === "delivery" && !address.trim()) return alert("Ingresá tu dirección.");

    const lines = [
      `🍔 *Pedido ${BRAND.name}*`,
      `👤 Cliente: ${name}`,
      ``,
      `*Productos:*`,
      ...cart.items.map((i) => `• ${i.qty}x ${i.name} — ${fmt(i.price * i.qty)}`),
      ``,
      `Subtotal: ${fmt(cart.total)}`,
      delivery === "delivery" ? `Delivery (${zoneData.label}): ${fmt(deliveryCost)}` : `Modalidad: Retiro en local`,
      `*TOTAL: ${fmt(grandTotal)}*`,
    ];
    if (delivery === "delivery") lines.push(``, `📍 Dirección: ${address}`);
    if (notes.trim()) lines.push(`📝 Notas: ${notes}`);

    const msg = encodeURIComponent(lines.join("\n"));
    window.open(`https://wa.me/${BRAND.phone}?text=${msg}`, "_blank");
    cart.clearCart();
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2>Finalizar pedido</h2>
          <button className="drawer-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="summary-box">
            {cart.items.map((i) => (
              <div key={i.id} className="summary-row">
                <span>{i.qty}x {i.name}</span><span>{fmt(i.price * i.qty)}</span>
              </div>
            ))}
          </div>

          <label className="field-label">Tu nombre *</label>
          <input className="field-input" placeholder="Ej: Juan Pérez" value={name} onChange={(e) => setName(e.target.value)} />

          <label className="field-label">¿Cómo lo querés recibir? *</label>
          <div className="delivery-toggle">
            <button className={`toggle-btn ${delivery === "pickup" ? "active" : ""}`} onClick={() => setDelivery("pickup")}>🏪 Retirar en local</button>
            <button className={`toggle-btn ${delivery === "delivery" ? "active" : ""}`} onClick={() => setDelivery("delivery")}>🛵 Delivery</button>
          </div>

          {delivery === "delivery" && (
            <>
              <label className="field-label">Seleccioná tu zona *</label>
              <div className="zone-grid">
                {DELIVERY_ZONES.map((z) => (
                  <button key={z.zone} className={`zone-btn ${zone === z.zone ? "active" : ""}`} onClick={() => setZone(z.zone)}>
                    <span className="zone-name">{z.label}</span>
                    <span className="zone-price">{fmt(z.price)}</span>
                  </button>
                ))}
              </div>
              <label className="field-label">Dirección *</label>
              <input className="field-input" placeholder="Calle, número, piso, etc." value={address} onChange={(e) => setAddress(e.target.value)} />
            </>
          )}

          <label className="field-label">Notas adicionales</label>
          <textarea className="field-input" rows={2} placeholder="Sin cebolla, extra salsa, etc." value={notes} onChange={(e) => setNotes(e.target.value)} />

          <div className="total-box">
            <div className="total-row"><span>Subtotal</span><span>{fmt(cart.total)}</span></div>
            {delivery === "delivery" && zoneData && (
              <div className="total-row"><span>Delivery</span><span>{fmt(deliveryCost)}</span></div>
            )}
            <div className="total-row total-grand"><span>TOTAL</span><span>{fmt(grandTotal)}</span></div>
          </div>

          <button className="btn-whatsapp" onClick={handleSend}>Enviar pedido por WhatsApp 📲</button>
        </div>
      </div>
    </div>
  );
}

// ─── Admin Panel ──────────────────────────────────────────────────────────────
function AdminPanel({ menu, onSave, onClose }) {
  const [pass, setPass] = useState("");
  const [auth, setAuth] = useState(false);
  const [localMenu, setLocalMenu] = useState(menu);
  const [saved, setSaved] = useState(false);

  const handleLogin = () => {
    if (pass === ADMIN_PASS) setAuth(true);
    else alert("Contraseña incorrecta");
  };

  const handleField = (id, field, value) =>
    setLocalMenu((prev) => prev.map((p) => p.id === id ? { ...p, [field]: value } : p));

  const handleSave = () => {
    onSave(localMenu);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    if (window.confirm("¿Resetear todo al menú original?")) {
      saveMenu(DEFAULT_MENU);
      onSave(DEFAULT_MENU);
      setLocalMenu(DEFAULT_MENU);
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal modal--admin">
        <div className="modal-header">
          <h2>⚙️ Panel de administración</h2>
          <button className="drawer-close" onClick={onClose}>✕</button>
        </div>

        {!auth ? (
          <div className="modal-body admin-login">
            <p>Ingresá la contraseña de administrador</p>
            <input
              className="field-input"
              type="password"
              placeholder="Contraseña"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            />
            <button className="btn-checkout" onClick={handleLogin}>Ingresar</button>
          </div>
        ) : (
          <div className="modal-body">
            <p className="admin-hint">Editá precios, imágenes y disponibilidad. Los cambios se guardan en este dispositivo.</p>
            <div className="admin-list">
              {localMenu.map((p) => (
                <div key={p.id} className="admin-item">
                  <img src={p.image} alt={p.name} className="admin-thumb" />
                  <div className="admin-item-fields">
                    <strong>{p.name}</strong>
                    <label className="field-label" style={{ marginTop: 6 }}>Precio ($)</label>
                    <input className="field-input" type="number" value={p.price} onChange={(e) => handleField(p.id, "price", Number(e.target.value))} />
                    <label className="field-label">URL de imagen</label>
                    <input className="field-input" value={p.image} onChange={(e) => handleField(p.id, "image", e.target.value)} />
                    <label className="admin-toggle-label">
                      <input type="checkbox" checked={p.available} onChange={(e) => handleField(p.id, "available", e.target.checked)} />
                      Disponible
                    </label>
                  </div>
                </div>
              ))}
            </div>
            <div className="admin-actions">
              <button className="btn-checkout" onClick={handleSave}>{saved ? "✅ Guardado" : "Guardar cambios"}</button>
              <button className="btn-reset" onClick={handleReset}>Resetear menú</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const cart = useCart();
  const [menu, setMenu] = useState(getMenu);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  const handleSaveMenu = (newMenu) => {
    saveMenu(newMenu);
    setMenu(newMenu);
  };

  const handleCheckout = () => {
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <Header
          cartCount={cart.count}
          onCartClick={() => setCartOpen(true)}
          onAdminClick={() => setAdminOpen(true)}
        />
        <main className="main">
          <div className="hero">
            <h2 className="hero-title">¿Qué vas a pedir hoy?</h2>
            <p className="hero-sub">Pedí online · retirá en local · o recibilo en tu puerta 🛵</p>
          </div>
          <Menu menu={menu} cart={cart} onAdd={cart.addItem} onRemove={cart.removeItem} />
        </main>

        {cart.count > 0 && (
          <div className="floating-cart" onClick={() => setCartOpen(true)}>
            🛒 Ver pedido ({cart.count}) — {fmt(cart.total)}
          </div>
        )}

        <CartDrawer cart={cart} open={cartOpen} onClose={() => setCartOpen(false)} onCheckout={handleCheckout} />
        {checkoutOpen && <CheckoutModal cart={cart} onClose={() => setCheckoutOpen(false)} />}
        {adminOpen && <AdminPanel menu={menu} onSave={handleSaveMenu} onClose={() => setAdminOpen(false)} />}
      </div>
    </>
  );
}
