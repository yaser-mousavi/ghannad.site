import { useState } from "react";
import { faqs } from "../data.js";

export default function Faq() {
  const [open, setOpen] = useState(null);

  return (
    <section id="faq">
      <h2 className="section-title">سوالات متداول</h2>
      <div className="faq-list">
        {faqs.map((f, i) => (
          <div className={`faq-item ${open === i ? "open" : ""}`} key={f.q}>
            <button
              className="faq-q"
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span>{f.q}</span>
              <span className="faq-arrow" aria-hidden="true">▾</span>
            </button>
            {open === i && <p className="faq-a">{f.a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
