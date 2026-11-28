import { site } from "../data.js";

export default function Hero() {
  return (
    <section id="hero">
      <div className="hero-inner">
        <div className="hero-text">
          <h1>{site.name}</h1>
          <p>{site.tagline}</p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-accent">رزرو وقت مشاوره</a>
            <a href="#services" className="btn btn-outline">خدمات</a>
          </div>
        </div>

        <div className="hero-photo">
          <img
            src={`${import.meta.env.BASE_URL}hero.webp`}
            alt={site.name}
            width="680"
            height="816"
            fetchpriority="high"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
