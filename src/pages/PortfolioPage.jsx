import { Link } from "react-router-dom";
import { AnimatedPage } from "../components/common/AnimatedPage";
import { CTASection } from "../components/common/CTASection";
import { SectionIntro } from "../components/common/SectionIntro";
import { ProjectCard } from "../components/portfolio/ProjectCard";
import { VideoCard } from "../components/portfolio/VideoCard";
import { categories, projects } from "../data/site";

export function PortfolioPage() {
  const videoProjects = projects.filter((project) => project.videoUrl).slice(0, 4);

  return (
    <AnimatedPage>
      <section className="page-hero container">
        <div className="page-hero__content">
          <span className="eyebrow">Portofolio</span>
          <h1>Pilihan karya foto dan video untuk wedding, prewedding, event, dan wisuda.</h1>
          <p>
            Kamu bisa mulai dari kategori utama, melihat project foto, lalu lanjut ke video highlight untuk mendapatkan
            gambaran yang lebih lengkap tentang karakter visual HOBAS PHOTOGRAPY.
          </p>
        </div>
        <div className="page-hero__media">
          <img alt="Portofolio HOBAS PHOTOGRAPY" src={projects[0].coverImage} />
        </div>
      </section>

      <section className="section container">
        <SectionIntro
          eyebrow="Pilih berdasarkan kategori"
          title="Setiap kategori punya ritme visual yang berbeda, namun tetap satu karakter."
          description="Wedding terasa lebih emosional, prewedding lebih intim, event lebih profesional, dan wisuda dibuat lebih ringan namun tetap spesial."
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
          eyebrow="Project"
          title="Pilihan project foto yang menunjukkan cara kami menangkap momen dengan lebih rapi dan terasa."
          description="Mulai dari momen yang emosional sampai momen yang ringan, setiap project tetap dijaga supaya enak dilihat dan nyaman dikenang."
        />
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="section container">
        <SectionIntro
          eyebrow="Video highlight"
          title="Selain foto, beberapa project juga kami tampilkan dalam format video."
          description="Bagian ini membantu calon klien melihat bagaimana suasana, gerak, dan emosi sebuah momen bisa terasa lebih hidup lewat video."
        />
        <div className="video-grid">
          {videoProjects.map((project) => (
            <VideoCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <CTASection
        description="Kalau kamu sudah tahu kebutuhan liputannya, langsung lanjut ke harga atau kirim detail acara lewat kontak."
        eyebrow="Mau langsung lanjut?"
        primary={{ label: "Lihat Harga", to: "/pricing" }}
        secondary={{ label: "Hubungi Kami", to: "/contact" }}
        title="Portofolio ini menunjukkan karakter karya, lalu paketnya bisa kita sesuaikan bersama."
      />
    </AnimatedPage>
  );
}
