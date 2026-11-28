import { site } from "../data.js";
import photo from "../assets/masoumeh.jpg";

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
          <img src={photo} alt={site.name} />
        </div>
      </div>
    </section>
  );
}
