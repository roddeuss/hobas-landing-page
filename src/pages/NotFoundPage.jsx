import { Link } from "react-router-dom";
import { AnimatedPage } from "../components/common/AnimatedPage";

export function NotFoundPage() {
  return (
    <AnimatedPage className="not-found-page">
      <section className="empty-state container">
        <span className="eyebrow">404</span>
        <h1>Halaman yang kamu cari belum tersedia.</h1>
        <p>Coba kembali ke beranda, buka portofolio, atau pilih halaman utama dari menu navigasi.</p>
        <div className="button-row">
          <Link className="button" to="/">
            Kembali ke Beranda
          </Link>
          <Link className="button button--ghost" to="/portfolio">
            Lihat Portofolio
          </Link>
        </div>
      </section>
    </AnimatedPage>
  );
}
