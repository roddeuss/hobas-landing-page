import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi2";
import { AnimatedPage } from "../components/common/AnimatedPage";
import { CTASection } from "../components/common/CTASection";
import { SectionIntro } from "../components/common/SectionIntro";
import { ProjectCard } from "../components/portfolio/ProjectCard";
import { categories, projects, services, siteMeta } from "../data/site";
import { formatCurrency } from "../utils/formatCurrency";

export function HomePage() {
  const featuredProjects = projects.filter((project) => ["wedding", "wisuda"].includes(project.category)).slice(0, 2);

  return (
    <AnimatedPage className="home-page">
      <section className="hero hero--home container">
        <div className="hero-copy hero-copy--narrow">
          <span className="eyebrow">Wedding / Prewedding / Event / Wisuda</span>
          <h1>Foto dan video yang enak dilihat hari ini, dan tetap berasa beberapa tahun lagi.</h1>
          <p>{siteMeta.intro}</p>
          <div className="button-row">
            <Link className="button" to="/portfolio">
              Lihat Portofolio
              <HiOutlineArrowRight />
            </Link>
            <Link className="button button--ghost" to="/contact">
              Hubungi Kami
            </Link>
          </div>
          <div className="stats-grid">
            {siteMeta.stats.map((item) => (
              <div className="stat-card" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-media hero-media--solo">
          <img alt="Hero HOBAS PHOTOGRAPY" src={siteMeta.heroImage} />
        </div>
      </section>

      <section className="section container">
        <SectionIntro
          eyebrow="Layanan utama"
          title="Empat kategori utama untuk kebutuhan personal, pasangan, dan brand."
          description="Setiap kategori dirancang dengan pendekatan visual yang rapi, hangat, dan tetap relevan dengan karakter acaranya."
        />
        <div className="category-grid">
          {categories.map((item) => (
            <Link className={`category-card accent-${item.accent}`} key={item.slug} to={`/portfolio/${item.slug}`}>
              <div className="category-card__media">
                <img alt={item.title} src={item.coverImage} />
              </div>
              <div className="category-card__body">
                <span className="eyebrow">{item.shortTitle}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section container">
        <SectionIntro
          eyebrow="Karya pilihan"
          title="Beberapa karya yang cukup mewakili cara HOBAS PHOTOGRAPY bercerita."
          description="Di halaman utama kami tampilkan secukupnya, supaya pengunjung bisa cepat menangkap kualitas visual tanpa merasa terlalu penuh."
        />
        <div className="project-grid project-grid--compact">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="section container">
        <SectionIntro
          eyebrow="Harga mulai dari"
          title="Harga dibuat singkat, jelas, dan tetap nyaman dibaca."
          description="Kalau ingin membandingkan fitur, add-on, dan paket yang paling cocok, kamu bisa lanjut ke halaman harga."
        />
        <div className="pricing-preview-grid">
          {services.map((service) => (
            <article className="pricing-preview-card" key={service.slug}>
              <div className="pricing-preview-card__head">
                <span className="eyebrow">{service.name}</span>
                {service.badge ? <span className="pricing-preview-card__badge">{service.badge}</span> : null}
              </div>
              <div className="pricing-preview-card__price">
                <span>Mulai dari</span>
                <h3>{formatCurrency(service.startingPrice)}</h3>
              </div>
              <p>{service.summary}</p>
              <Link className="pricing-preview-card__link" to="/pricing">
                Lihat detail harga
              </Link>
            </article>
          ))}
        </div>
      </section>

      <CTASection
        description="Kalau kamu sudah punya tanggal, lokasi, atau gambaran konsepnya, langsung kirim detailnya lewat WhatsApp atau halaman kontak."
        eyebrow="Siap mulai?"
        primary={{ label: "Hubungi Kami", to: "/contact" }}
        secondary={{ label: "Lihat Harga", to: "/pricing" }}
        title="Yuk ngobrol soal foto dan video yang paling pas untuk momenmu."
      />
    </AnimatedPage>
  );
}
