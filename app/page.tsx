
"use client";

import { useMemo, useState } from "react";

const products = [
  {
    id: 1,
    name: "NYLON METAL IN ECONYL JACKET®",
    category: "Jackets",
    price: 1200,
    image:
      "https://stoneisland-cdn.thron.com/delivery/public/image/stoneisland/L2S154100078S0019V0060_R/ppk73x/std/768x1024/4100078-nylon-metal-in-econylr,-photo.jpg?scalemode=centered&adjustcrop=reduce&quality=90&format=avif",
    tag: "COATS AND JACKETS",
  },
  {
    id: 2,
    name: "Ribbed Soft Organic Cotton",
    category: "T-Shirts",
    price: 920,
    image:
      "https://stoneisland-cdn.thron.com/delivery/public/image/stoneisland/L2S155100154S00D8V0093_F/ppk73x/std/768x1024/5100154-ribbed-soft-organic-cotton,-photo.jpg?scalemode=centered&adjustcrop=reduce&quality=90&format=avif",
    tag: "CREW NECK SWEATERS",
  },
  {
    id: 3,
    name: "Autumn_Winter 026-027",
    category: "Jackets",
    price: 750,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTx7icoB5WXQf01ZeZJILTIcEsFmIvcil9IkGzCKgXgE__Aa5QJDfKh0Js&s=10",
    tag: "WINTER COLLECTION",
  },
  {
    id: 4,
    name: "Strecth Organic Cotton Twill",
    category: "Pants",
    price: 550,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjpSUun7l3zNB5_1omHmuW3iGeFz63Wk7s9AuAkYRkloMhYSTcu3xMn-Ab&s=10",
    tag: "3100031",
  },
  {
    id: 5,
    name: " Uni-Sex Hoodie",
    category: "T-Shirts",
    price: 888,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeBATx8Y-YWX8P73jO_6ECmuynneBpF5uDW0lmIpT1skrxNadbVDjYLYl4&s=10",
    tag: "Hoodie Uni-Sex",
  },
  {
    id: 6,
    name: "Baseball caps",
    category: "",
    price: 650,
    image:
      "https://stoneisland-cdn.thron.com/delivery/public/image/stoneisland/L2S149100001S00J7VJ201_F/ppk73x/std/0x0/L2S149100001S00J7VJ201_F.jpg",
    tag: "Base ball caps",
  },
];

const formatPrice = (price: number) =>
  "$" + price.toLocaleString("id-ID");

function Logo() {
  return (
    <div className="brand-logo">

      <img
      src="https://cdn.prod.website-files.com/616f2957e7186a2f5297335c/6628bdde924012430e13dc04_Stone-island.webp"
      alt="Stone Island Logo"
      className="compass-logo"
      />
      <span>STONE ISLAND</span>
    </div>
  );
}

export default function Home() {
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState<number[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
  const [size, setSize] = useState("M");
  const [message, setMessage] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchCategory =
        category === "All" || product.category === category;
      const matchSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchCategory && matchSearch;
    });
  }, [category, search]);

  const cartProducts = cart
    .map((id) => products.find((product) => product.id === id))
    .filter((product) => product !== undefined);

  const total = cartProducts.reduce(
    (sum, product) => sum + product.price,
    0
  );

  function addToCart(id: number) {
    setCart((previous) => [...previous, id]);
    setSelectedProduct(null);
    setShowCart(true);
  }

  function toggleFavorite(id: number) {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  function notify(text: string) {
    setMessage(text);
    setTimeout(() => setMessage(""), 2500);
  }

  return (
    <main>
      {/* ANNOUNCEMENT */}
      <div className="announcement">
        COMPLIMENTARY STANDARD SHIPPING
      </div>

      {/* NAVBAR */}
      <header className="navbar">
        <button
          className="menu-button"
          onClick={() => notify("Explore our collection")}
        >
          ☰
        </button>

        <a href="#" className="https://images.seeklogo.com/logo-png/41/2/stone-island-logo-png_seeklogo-412981.png">
          <Logo />
        </a>

        <nav className="nav-links">
          <a href="#home">HOME</a>
          <a href="#collection">COLLECTION</a>
          <a href="#about">ABOUT</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="hero-label">STONE ISLAND / RESEARCH</p>
          <h1>
            STONE ISLAND
            <br />
            <span>CORPORATION</span>
          </h1>
          <p className="hero-description">
            Photographed inside the salt mines of Petralia Soprana, the holiday selection brings the natural and the engineered together, with innovation and material research at its core.

Iconic Stone Island garments are reimagined, including the 4100073 Ice Knit Jacket: a down bomber made from a thermosensitive yarn knitted into panels that shifts in color as the temperature drops.
          </p>
          <a href="#collection" className="hero-button">
            EXPLORE COLLECTION <span>↗</span>
          </a>
        </div>
        <div className="hero-bottom">
          <span>EST. 1982</span>
          <span>ITALIAN DESIGN & INNOVATION</span>
          <span>001 / 026</span>
        </div>
      </section>

      {/* INTRO */}
      <section className="intro" id="about">
        <p className="section-label">THE BRAND / 001</p>
        <h2>
          RESEARCH
          <br />
          EXPERIMENTAL
          <br />
          <span>FUNGTION</span>
        </h2>
        <p className="intro-description">
          The History of Stone Island

Founded in 1982 in Ravarino, Italy, Stone Island was established by Italian designer Massimo Osti. The brand was born from a passion for textile research, material innovation, and experimental clothing design.

Initially, Stone Island focused on exploring unconventional fabrics and innovative dyeing techniques. Its first collection introduced Tela Stella, a unique material inspired by military tarpaulin fabrics, which became an important part of the brand's identity.

The name Stone Island reflects a spirit of exploration and adventure, while its iconic compass logo represents direction, discovery, and the pursuit of innovation.

Over the years, Stone Island has evolved into an internationally recognized fashion brand, combining technical research, functional design, and contemporary style. Its influence extends beyond fashion, becoming an important part of streetwear and modern clothing culture.

Stone Island is more than just clothing. It represents innovation, exploration, and a continuous passion for pushing the boundaries of design
        </p>
      </section>

      {/* COLLECTION */}
      <section className="collection" id="collection">
        <div className="collection-heading">
          <div>
            <p className="section-label">DISCOVER OUR SELECTION</p>
            <h2>NEW COLLECTION</h2>
          </div>
          <span className="product-count">
            0{filteredProducts.length} PRODUCTS
          </span>
        </div>

        {/* FILTER */}
        <div className="filters">
          {["All", "Jackets", "T-Shirts", "Pants"].map((item) => (
            <button
              key={item}
              className={category === item ? "filter active" : "filter"}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {/* PRODUCT GRID */}
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <span className="product-tag">{product.tag}</span>

                <button
                  className={
                    favorites.includes(product.id)
                      ? "favorite-button liked"
                      : "favorite-button"
                  }
                  onClick={() => toggleFavorite(product.id)}
                  aria-label="Add to wishlist"
                >
                  {favorites.includes(product.id) ? "♥" : "♡"}
                </button>

                <button
                  className="quick-view"
                  onClick={() => setSelectedProduct(product.id)}
                >
                  QUICK VIEW +
                </button>
              </div>

              <div className="product-info">
                <div>
                  <h3>{product.name}</h3>
                  <p>{product.category}</p>
                </div>
                <strong>{formatPrice(product.price)}</strong>
              </div>
            </article>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="empty-message">Product not found.</p>
        )}
      </section>

      {/* BANNER */}
      <section className="research-banner">
        <div>
          <p className="section-label">STONE ISLAND / RESEARCH</p>
          <h2>BEYOND THE
            <br />
            ORDINARY.
          </h2>
          <a href="#about">DISCOVER OUR STORY ↗</a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <Logo />
        <p>RESEARCH. INNOVATION. FUNCTION.</p>
        <div className="footer-links">
          <a href="#home">HOME</a>
          <a href="#collection">COLLECTION</a>
          <a href="#about">ABOUT US</a>
        </div>
        <span>© 2026 STONE ISLAND CONCEPT STORE</span>
      </footer>

      {/* QUICK VIEW MODAL */}
      {selectedProduct !== null && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div className="product-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="close-button"
              onClick={() => setSelectedProduct(null)}
            >
              ✕
            </button>

            {products
              .filter((p) => p.id === selectedProduct)
              .map((product) => (
                <div className="modal-content" key={product.id}>
                  <img src={product.image} alt={product.name} />
                  <div className="modal-details">
                    <p className="section-label">{product.category}</p>
                    <h2>{product.name}</h2>
                    <h3>{formatPrice(product.price)}</h3>
                    <p>Select your size:</p>
                    <div className="sizes">
                      {["S", "M", "L", "XL"].map((item) => (
                        <button
                          key={item}
                          className={size === item ? "size active" : "size"}
                          onClick={() => setSize(item)}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                    <button
                      className="add-button"
                      onClick={() => addToCart(product.id)}
                    >
                      ADD TO BAG — {size}
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* SHOPPING CART */}
      {showCart && (
        <div className="cart-overlay" onClick={() => setShowCart(false)}>
          <div className="cart-panel" onClick={(e) => e.stopPropagation()}>
            <div className="cart-heading">
              <h2>YOUR BAG ({cart.length})</h2>
              <button onClick={() => setShowCart(false)}>✕</button>
            </div>

            {cartProducts.length === 0 ? (
              <p className="empty-message">Your bag is currently empty.</p>
            ) : (
              <>
                {cartProducts.map((product, index) => (
                  <div className="cart-item" key={`${product.id}-${index}`}>
                    <img src={product.image} alt={product.name} />
                    <div>
                      <h3>{product.name}</h3>
                      <p>{formatPrice(product.price)}</p>
                      <button
                        onClick={() =>
                          setCart((previous) =>
                            previous.filter((_, i) => i !== index)
                          )
                        }
                      >
                        REMOVE
                      </button>
                    </div>
                  </div>
                ))}

                <div className="cart-total">
                  <span>TOTAL</span>
                  <strong>{formatPrice(total)}</strong>
                </div>

                <button
                  className="add-button"
                  onClick={() => notify("Demo checkout successful!")}
                >
                  PROCEED TO CHECKOUT
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* NOTIFICATION */}
      {message && <div className="toast">{message}</div>}
    </main>
  );
}
