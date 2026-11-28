import { useEffect, useState } from "react";
import { getProducts } from "../api.js";
import { site } from "../data.js";
import { finalPrice, fmt } from "../utils.js";
import "./shop.css";

export default function Shop() {
  const [products, setProducts] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    getProducts().then(setProducts).catch(() => setError(true));
  }, []);

  const imgSrc = (img) => (/^https?:\/\//.test(img) ? img : `${import.meta.env.BASE_URL}products/${img}`);

  const wa = site.contact.whatsapp;
  const orderLink = (p) =>
    wa ? `https://wa.me/${wa}?text=${encodeURIComponent(`سلام، می‌خوام «${p.name}» رو سفارش بدم.`)}` : "#contact";

  let body;
  if (error) body = <p className="shop-msg">فروشگاه به‌زودی راه‌اندازی می‌شه.</p>;
  else if (!products) body = <p className="shop-msg">در حال بارگذاری...</p>;
  else if (!products.length) body = <p className="shop-msg">فعلاً محصولی ثبت نشده.</p>;
  else
    body = (
      <div className="product-grid">
        {products.map((p) => (
          <article className="product" key={p.id}>
            <div className="product-img">
              {p.image ? <img src={imgSrc(p.image)} alt={p.name} loading="lazy" /> : <span>🧩</span>}
              {p.discount > 0 && <span className="badge">{p.discount.toLocaleString("fa-IR")}٪ تخفیف</span>}
            </div>
            <h3>{p.name}</h3>
            {p.description && <p className="product-desc">{p.description}</p>}
            <div className="price">
              {p.discount > 0 && <del>{fmt(p.price)}</del>}
              <strong>{fmt(finalPrice(p))}</strong>
            </div>
            {p.stock === 0 ? (
              <span className="out">ناموجود</span>
            ) : (
              <>
                {p.stock <= 3 && <small className="low">فقط {p.stock.toLocaleString("fa-IR")} عدد مونده</small>}
                <a className="btn btn-sm" href={orderLink(p)} {...(wa && { target: "_blank", rel: "noreferrer" })}>
                  سفارش
                </a>
              </>
            )}
          </article>
        ))}
      </div>
    );

  return (
    <section id="shop">
      <h2 className="section-title">فروشگاه</h2>
      {body}
    </section>
  );
}
