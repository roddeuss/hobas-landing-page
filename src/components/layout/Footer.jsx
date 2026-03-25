import { Link } from "react-router-dom";
import { categories, siteMeta } from "../../data/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <p className="eyebrow">{siteMeta.brandName}</p>
          <h3>Visual hangat dan elegan untuk wedding, prewedding, dan event.</h3>
          <p>{siteMeta.intro}</p>
        </div>

        <div>
          <h4>Navigasi</h4>
          <div className="footer-links">
            <Link to="/">Beranda</Link>
            <Link to="/about">Tentang</Link>
            <Link to="/portfolio">Portofolio</Link>
            <Link to="/pricing">Harga</Link>
            <Link to="/contact">Hubungi</Link>
          </div>
        </div>

        <div>
          <h4>Kategori</h4>
          <div className="footer-links">
            {categories.map((item) => (
              <Link key={item.slug} to={`/portfolio/${item.slug}`}>
                {item.shortTitle}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4>Kontak</h4>
          <div className="footer-links">
            {siteMeta.socials.map((item) => (
              <a href={item.href} key={item.label} rel="noreferrer" target="_blank">
                {item.label}: {item.value}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>(c) 2026 {siteMeta.brandName}. Dokumentasi untuk wedding, prewedding, dan event.</span>
        <span>WhatsApp: +62 813-7092-5582</span>
      </div>
    </footer>
  );
}
