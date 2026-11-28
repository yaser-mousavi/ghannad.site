import { services } from "../data.js";

export default function Services() {
  return (
    <section id="services">
      <h2 className="section-title">خدمات</h2>
      <div className="services-card wide">
        {services.map((s) => (
          <div className="service-block" key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
