import "./Products.css";
import { useMemo, useState } from "react";

const whatsappNumber = "919744547790";

const products = [
  { id: 1, name: "Yamaha F280 Acoustic Guitar", category: "Guitars", price: "₹7,690", originalPrice: "₹7,990", discount: "4% off", rating: "4.8", reviews: "124", image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=900&q=85", tag: "Yamaha" },
  { id: 12, name: "Yamaha FS80C Guitar", category: "Guitars", price: "₹9,300", originalPrice: "₹9,490", discount: "2% off", rating: "4.7", reviews: "42", image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=900&q=85", tag: "Yamaha" },
  { id: 13, name: "Challenger Appolo 39 Guitar", category: "Guitars", price: "₹4,250", originalPrice: "₹4,500", discount: "6% off", rating: "4.6", reviews: "31", image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=900&q=85", tag: "Challenger" },
  { id: 14, name: "Kadence Frontier 40 Guitar", category: "Guitars", price: "₹5,000", originalPrice: "₹6,050", discount: "17% off", rating: "4.7", reviews: "67", image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=900&q=85", tag: "Kadence" },
  { id: 15, name: "Kadence Frontier FNTR EQ Guitar", category: "Guitars", price: "₹6,000", originalPrice: "₹6,600", discount: "9% off", rating: "4.7", reviews: "39", image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=900&q=85", tag: "Kadence" },
  { id: 16, name: "Kadence Acoustica 34 Guitar", category: "Guitars", price: "₹6,100", originalPrice: "₹6,600", discount: "8% off", rating: "4.7", reviews: "36", image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=900&q=85", tag: "Kadence" },
  { id: 17, name: "Kadence Acoustica A311 36 Guitar", category: "Guitars", price: "₹6,100", originalPrice: "₹6,600", discount: "8% off", rating: "4.7", reviews: "29", image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=900&q=85", tag: "Kadence" },
  { id: 18, name: "Kadence Classic Guitar 41 KC4INA", category: "Guitars", price: "₹7,999", originalPrice: "₹8,999", discount: "11% off", rating: "4.8", reviews: "43", image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=900&q=85", tag: "Kadence" },
  { id: 19, name: "Kadence Electric Guitar KST1", category: "Guitars", price: "₹13,000", originalPrice: "₹19,999", discount: "35% off", rating: "4.8", reviews: "52", image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=900&q=85", tag: "Kadence", variants: ["Red", "Blue", "Black", "White"] },
  { id: 20, name: "Kadence Vivaldi 4/4 Violin", category: "Violins", price: "₹5,000", originalPrice: "₹6,050", discount: "17% off", rating: "4.7", reviews: "28", image: "https://kadence.in/wp-content/uploads/2023/11/VV01.jpg", tag: "Kadence" },
  { id: 21, name: "Cajon HB-01", category: "Percussion", price: "₹6,499", originalPrice: "₹6,999", discount: "7% off", rating: "4.7", reviews: "22", image: "https://images.unsplash.com/photo-1593697972673-37a6e43614d3?auto=format&fit=crop&w=900&q=85", tag: "Cajon" },
  { id: 22, name: "Cajon CL 50 A", category: "Percussion", price: "₹9,500", originalPrice: "₹10,499", discount: "10% off", rating: "4.8", reviews: "18", image: "https://images.unsplash.com/photo-1593697972673-37a6e43614d3?auto=format&fit=crop&w=900&q=85", tag: "Cajon" },
  { id: 23, name: "Cajon CL 2506", category: "Percussion", price: "₹5,000", originalPrice: "₹5,499", discount: "9% off", rating: "4.7", reviews: "19", image: "https://images.unsplash.com/photo-1593697972673-37a6e43614d3?auto=format&fit=crop&w=900&q=85", tag: "Cajon" },
  { id: 2, name: "Yamaha PSR-F52 Keyboard", category: "Keyboards", price: "₹9,200", originalPrice: "₹9,590", discount: "4% off", rating: "4.7", reviews: "89", image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=900&q=85", tag: "Yamaha" },
  { id: 7, name: "Yamaha PSR-E283 Keyboard", category: "Keyboards", price: "₹12,600", originalPrice: "₹12,990", discount: "3% off", rating: "4.7", reviews: "42", image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=900&q=85", tag: "Yamaha" },
  { id: 8, name: "Yamaha PSR-E383 Keyboard", category: "Keyboards", price: "₹17,600", originalPrice: "₹17,990", discount: "2% off", rating: "4.8", reviews: "31", image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=900&q=85", tag: "Yamaha" },
  { id: 9, name: "Yamaha PSR-i300 Keyboard", category: "Keyboards", price: "₹16,600", originalPrice: "₹16,990", discount: "2% off", rating: "4.7", reviews: "25", image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=900&q=85", tag: "Yamaha" },
  { id: 10, name: "Casio CTK-2550 Keyboard", category: "Keyboards", price: "₹9,700", originalPrice: "₹10,495", discount: "8% off", rating: "4.6", reviews: "54", image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=900&q=85", tag: "Casio" },
  { id: 11, name: "Casio CT-S200 Keyboard", category: "Keyboards", price: "₹9,100", originalPrice: "₹9,495", discount: "4% off", rating: "4.7", reviews: "38", image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=900&q=85", tag: "Casio" },
  { id: 3, name: "Kadence Ukulele 23", category: "String Instruments", price: "₹3,000", originalPrice: "₹3,300", discount: "9% off", rating: "4.6", reviews: "62", image: "https://images.unsplash.com/photo-1525201548942-d8732f6617a0?auto=format&fit=crop&w=900&q=85", tag: "Kadence" },
  { id: 4, name: "Bamboo Flute – C Scale", category: "Wind Instruments", price: "₹1,250", originalPrice: "₹1,600", discount: "22% off", rating: "4.9", reviews: "46", image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=900&q=85", tag: "Academy favourite" },
  { id: 5, name: "Tabla Set", category: "Percussion", price: "₹6,500", originalPrice: "₹7,000", discount: "8% off", rating: "4.8", reviews: "37", image: "https://images.unsplash.com/photo-1593697972673-37a6e43614d3?auto=format&fit=crop&w=900&q=85", tag: "Limited stock" },
  { id: 6, name: "Beginner Music Essentials Kit", category: "Accessories", price: "₹1,899", originalPrice: "₹2,499", discount: "24% off", rating: "4.7", reviews: "73", image: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=900&q=85", tag: "Value combo" },
];

const productImages = {
  1: "https://yamahamusicstore.in/products-images/enlarge-image/VCV2260.jpg?v=1756718016",
  2: "https://classic-educational.ae/cdn/shop/products/1jPmwa4ea9ezD_kk6-2ge1laOkXgJhnWf.jpg?v=1679898235",
  7: "https://www.kley-zemer.co.il/Media/Uploads/PSR-E283_o_0004444444%281%29.webp",
  8: "https://www.kley-zemer.co.il/Media/Uploads/PSR-E383_o_0001_8a8083281f8b4d739d1a388919a9e055111111%281%29.webp",
  9: "https://joondalupmusic.com.au/cdn/shop/files/PSR-I300-o-0001_6e8f78754dfeadbafa6f5b36fd4b1ee6.jpg?v=1724216516",
  10: "https://www.musicstores.in/img/p/2/0/9/7/2097.jpg",
  11: "https://acousticyard.com/cdn/shop/files/Casio-CTS200-Range-done.jpg?v=1717580993",
  12: "https://yamahamusicstore.in/uploads/fs80c.webp",
  14: "https://kadence.in/wp-content/uploads/2024/01/CRE-KAD-FNTR-BRNC-1-600x600.jpg",
  16: "https://m.media-amazon.com/images/I/41i0Ey5seIL.jpg",
  20: "https://kadence.in/wp-content/uploads/2023/11/VV01.jpg",
};

function Products() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedVariants, setSelectedVariants] = useState({});
  const categories = ["All", ...new Set(products.map(({ category }) => category))];
  const visibleProducts = useMemo(() => products.filter((product) => (
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (activeCategory === "All" || product.category === activeCategory)
  )), [searchTerm, activeCategory]);

  const buyOnWhatsApp = (product) => {
    const selectedVariant = selectedVariants[product.id] || product.variants?.[0];
    const variantDetail = selectedVariant ? ` Colour: *${selectedVariant}*.` : "";
    const message = `Hi Harisree Music Academy! I would like to buy *${product.name}* (${product.price}).${variantDetail} Please share availability and delivery details.`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  const enquireOnWhatsApp = () => {
    const message = `Hi Harisree Music Academy! I need assistance in buying my instrument. Please help me with the purchase.`;
        window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return <div className="products-page">
    <section className="products-hero">
      <div className="products-hero__content">
        <p className="products-eyebrow">HARISREE MUSICALS</p><h1>Find your sound.</h1>
        <p>Hand-picked instruments and essentials for every stage of your musical journey.</p>
        <div className="products-search" role="search"><span aria-hidden="true">⌕</span><input type="search" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search guitars, keyboards, accessories..." aria-label="Search products" /></div>
      </div>
      <div className="products-hero__note"><span>✦</span><p>Need help choosing?</p><strong>Message us directly on WhatsApp</strong><button className="enquire-button" onClick={enquireOnWhatsApp}>Enquire now <span aria-hidden="true">↗</span></button></div>
    </section>
    <section className="shop-content">
      <div className="shop-toolbar"><div><p className="section-kicker">SHOP INSTRUMENTS</p><h2>Made for music makers</h2></div><p className="product-count">{visibleProducts.length} products</p></div>
      <div className="category-chips" aria-label="Product categories">{categories.map((category) => <button key={category} className={activeCategory === category ? "category-chip active" : "category-chip"} onClick={() => setActiveCategory(category)}>{category}</button>)}</div>
      {visibleProducts.length ? <div className="product-grid">{visibleProducts.map((product) => <article className="product-card" key={product.id}>
        <div className="product-image-wrap"><img src={productImages[product.id] || product.image} alt={product.name} /><span className="product-tag">{product.tag}</span><button className="wishlist-button" aria-label={`Save ${product.name}`}>♡</button></div>
        <div className="product-details"><p className="product-category">{product.category}</p><h3>{product.name}</h3><div className="product-rating"><span>{product.rating} ★</span><small>({product.reviews})</small></div><div className="product-price"><strong>{product.price}</strong><del>{product.originalPrice}</del><em>{product.discount}</em></div>{product.variants && <div className="product-variants"><span>Available colours</span><div>{product.variants.map((variant) => <button key={variant} type="button" className={selectedVariants[product.id] === variant || (!selectedVariants[product.id] && variant === product.variants[0]) ? `colour-swatch colour-swatch--${variant.toLowerCase()} selected` : `colour-swatch colour-swatch--${variant.toLowerCase()}`} onClick={() => setSelectedVariants((current) => ({ ...current, [product.id]: variant }))} aria-label={`Select ${variant}`} title={variant}>{variant}</button>)}</div></div>}<p className="delivery-note">Free delivery • Usually ships in 2–4 days</p><button className="buy-button" onClick={() => buyOnWhatsApp(product)}>Buy now <span aria-hidden="true">↗</span></button></div>
      </article>)}</div> : <div className="empty-products"><span>♫</span><h3>No products found</h3><p>Try a different search or browse all categories.</p><button onClick={() => { setSearchTerm(""); setActiveCategory("All"); }}>Show all products</button></div>}
    </section>
    <section className="shop-assurance"><div><span>✓</span><p><strong>Personal guidance</strong>Get a recommendation before you buy.</p></div><div><span>⌂</span><p><strong>Local academy store</strong>Order straight from Harisree.</p></div><div><span>◌</span><p><strong>Easy ordering</strong>One tap opens a WhatsApp chat.</p></div></section>
  </div>;
}

export default Products;
