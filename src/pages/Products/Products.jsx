import { useDeferredValue, useMemo, useRef, useState } from "react";
import { CATEGORY_PHOTO, PRODUCTS, RATINGS_VERIFIED, WHATSAPP_SHOP_NUMBER } from "../../data/products";
import { unsplashSrcSet } from "../../lib/images";
import useReveal from "../../hooks/useReveal";
import usePageMeta from "../../hooks/usePageMeta";
import Button from "../../components/ui/Button";
import Icon from "../../components/ui/Icon";
import Photo from "../../components/ui/Photo";
import styles from "./Products.module.css";

const shopLink = (message) => `https://wa.me/${WHATSAPP_SHOP_NUMBER}?text=${encodeURIComponent(message)}`;
const HELP_MESSAGE = "Hi Harisree Music Academy! I need assistance in buying my instrument. Please help me with the purchase.";
const CATEGORIES = ["All", ...new Set(PRODUCTS.map((p) => p.category))];
const COUNTS = PRODUCTS.reduce((acc, p) => ({ ...acc, [p.category]: (acc[p.category] ?? 0) + 1 }), { All: PRODUCTS.length });

const ASSURANCES = [
  { icon: "check", title: "Personal guidance", text: "Get a recommendation before you buy.", tone: "tile--leaf" },
  { icon: "store", title: "Local academy store", text: "Order straight from Harisree.", tone: "tile--cream" },
  { icon: "whatsapp", title: "Easy ordering", text: "One tap opens a WhatsApp chat.", tone: "tile--blush" },
];

function ProductImage({ product }) {
  const [failed, setFailed] = useState(false);
  const localPhoto = product.photo ?? (failed ? CATEGORY_PHOTO[product.category] ?? "guitar" : null);
  if (localPhoto) {
    return <Photo name={localPhoto} alt={product.name} className={styles.cover} sizes="(max-width: 640px) 50vw, 280px" />;
  }
  const unsplash = unsplashSrcSet(product.image);
  return (
    <img
      className={unsplash ? styles.cover : styles.contain}
      src={unsplash?.src ?? product.image}
      srcSet={unsplash?.srcSet}
      sizes="(max-width: 640px) 50vw, (max-width: 1080px) 33vw, 280px"
      width="320"
      height="320"
      alt={product.name}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}

function ProductCard({ product }) {
  const [variant, setVariant] = useState(product.variants?.[0]);

  const buy = () => {
    const colour = variant ? ` Colour: *${variant}*.` : "";
    const message = `Hi Harisree Music Academy! I would like to buy *${product.name}* (${product.price}).${colour} Please share availability and delivery details.`;
    window.open(shopLink(message), "_blank", "noopener,noreferrer");
  };

  return (
    <article className={`card card--hover ${styles.card}`}>
      <div className={styles.media}>
        <ProductImage product={product} />
        <span className={styles.tag}>{product.tag}</span>
      </div>
      <div className={styles.details}>
        <p className={styles.category}>{product.category}</p>
        <h3>{product.name}</h3>
        {RATINGS_VERIFIED && (
          <p className={styles.rating}>
            <span>{product.rating} <span aria-hidden="true">★</span></span>
            <small>({product.reviews} reviews)</small>
          </p>
        )}
        <p className={styles.price}>
          <strong>{product.price}</strong>
          <del aria-label={`was ${product.originalPrice}`}>{product.originalPrice}</del>
          <em>{product.discount}</em>
        </p>
        {product.variants && (
          <fieldset className={styles.variants}>
            <legend>Colour: <b>{variant}</b></legend>
            <div>
              {product.variants.map((v) => (
                <button
                  key={v}
                  type="button"
                  className={styles.swatch}
                  data-colour={v.toLowerCase()}
                  aria-pressed={variant === v}
                  aria-label={v}
                  title={v}
                  onClick={() => setVariant(v)}
                />
              ))}
            </div>
          </fieldset>
        )}
        <p className={styles.delivery}>Free delivery · Usually ships in 2–4 days</p>
        <button type="button" className={`btn btn--gold btn--sm ${styles.buy}`} onClick={buy} aria-label={`Buy ${product.name} on WhatsApp`}>
          <Icon name="whatsapp" />Buy now
        </button>
      </div>
    </article>
  );
}

export default function Products() {
  const scope = useRef(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const deferredQuery = useDeferredValue(query);
  usePageMeta({
    title: "Harisree Musicals shop",
    description: "Guitars, keyboards, violins, percussion and accessories from Harisree Musicals. Order on WhatsApp.",
  });
  useReveal(scope);

  const visible = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return PRODUCTS.filter(
      (p) => (category === "All" || p.category === category) && (!q || `${p.name} ${p.category} ${p.tag}`.toLowerCase().includes(q))
    );
  }, [deferredQuery, category]);

  const reset = () => { setQuery(""); setCategory("All"); };

  return (
    <div ref={scope}>
      <section className={styles.hero} aria-labelledby="shop-title">
        <div className={`wrap ${styles.heroGrid}`}>
          <div data-page-hero>
            <p className={styles.brand}>Harisree Musicals</p>
            <h1 id="shop-title" className="h1">Find your sound</h1>
            <p className="lead">Hand-picked instruments and essentials for every stage of your musical journey.</p>
            <form className={styles.search} role="search" onSubmit={(e) => e.preventDefault()}>
              <Icon name="search" />
              <label htmlFor="shop-search" className="sr-only">Search products</label>
              <input
                id="shop-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search instruments"
                autoComplete="off"
              />
            </form>
          </div>
          <aside className={styles.help} data-page-hero-photo>
            <span className={styles.helpIcon}><Icon name="spark" /></span>
            <p>Need help choosing?</p>
            <strong>Message us directly on WhatsApp</strong>
            <Button href={shopLink(HELP_MESSAGE)} icon="whatsapp">Ask for advice</Button>
          </aside>
        </div>
      </section>

      <section className="section" aria-labelledby="catalogue-title">
        <div className="wrap">
          <div className={styles.toolbar}>
            <h2 className="h2" id="catalogue-title">Made for music makers</h2>
            <p className={styles.count} aria-live="polite">{visible.length} {visible.length === 1 ? "product" : "products"}</p>
          </div>

          <div className={styles.chips} role="group" aria-label="Product categories">
            {CATEGORIES.map((c) => (
              <button key={c} type="button" className={styles.chip} aria-pressed={category === c} onClick={() => setCategory(c)}>
                {c}<span>{COUNTS[c]}</span>
              </button>
            ))}
          </div>

          {visible.length ? (
            <div className={styles.grid}>
              {visible.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div className={styles.empty}>
              <span className={styles.helpIcon}><Icon name="search" /></span>
              <h3>No products found</h3>
              <p>Try a different search or browse all categories.</p>
              <button type="button" className="btn btn--deep btn--sm" onClick={reset}>Show all products</button>
            </div>
          )}
        </div>
      </section>

      <section className="section section--flush-top" aria-label="Why buy from Harisree">
        <div className={`wrap ${styles.assurance}`} data-stagger>
          {ASSURANCES.map((a) => (
            <div key={a.title} className={`tile ${a.tone}`}>
              <span className="tile__icon"><Icon name={a.icon} /></span>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
