import { about } from "../data.js";

export default function About() {
  return (
    <section id="about">
      <div className="about-inner">
        <h2>درباره من</h2>
        {about.map((p, i) => (
          <p key={p} className={i === 0 ? "lead" : ""}>{p}</p>
        ))}
      </div>
    </section>
  );
}
