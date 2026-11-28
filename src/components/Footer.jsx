import { site } from "../data.js";

export default function Footer() {
  return (
    <footer>
      <p>ساخته شده با ❤️ برای {site.name}</p>
      <p>{site.year}</p>
    </footer>
  );
}
