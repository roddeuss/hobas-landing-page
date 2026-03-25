import { Link, useParams } from "react-router-dom";
import { AnimatedPage } from "../components/common/AnimatedPage";
import { CTASection } from "../components/common/CTASection";
import { SectionIntro } from "../components/common/SectionIntro";
import { ProjectCard } from "../components/portfolio/ProjectCard";
import { VideoCard } from "../components/portfolio/VideoCard";
import { categories, projects, services } from "../data/site";
import { NotFoundPage } from "./NotFoundPage";

export function CategoryPage() {
  const { category } = useParams();
  const currentCategory = categories.find((item) => item.slug === category);
  const relatedService = services.find((item) => item.slug === category);
  const categoryProjects = projects.filter((item) => item.category === category);
  const categoryVideos = categoryProjects.filter((item) => item.videoUrl);

  if (!currentCategory) {
    return <NotFoundPage />;
  }

  return (
    <AnimatedPage>
      <section className="page-hero page-hero--immersive container">
        <div className="page-hero__content">
          <span className="eyebrow">{currentCategory.shortTitle}</span>
          <h1>{currentCategory.title}</h1>
          <p>{currentCategory.description}</p>
          <div className="button-row">
            <Link className="button" to="/contact">
              Cek ketersediaan
            </Link>
            <Link className="button button--ghost" to="/pricing">
              Lihat harga
            </Link>
          </div>
        </div>
        <div className="page-hero__media">
          <img alt={currentCategory.title} src={currentCategory.coverImage} />
        </div>
      </section>

      <section className="section container info-columns">
        <div className="info-card">
          <span className="eyebrow">Fokus layanan</span>
          <h3>{relatedService?.name}</h3>
          <p>{relatedService?.summary}</p>
        </div>
        <div className="info-card">
          <span className="eyebrow">Yang umumnya didapat</span>
          <ul className="feature-list feature-list--compact">
            {relatedService?.features?.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section container">
        <SectionIntro
          eyebrow="Project"
          title={`Lihat karya ${currentCategory.shortTitle.toLowerCase()} lebih detail.`}
          description="Setiap halaman project memberi ruang untuk cerita, galeri foto, dan hasil akhir yang lebih lengkap."
        />
        <div className="project-grid">
          {categoryProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {categoryVideos.length ? (
        <section className="section container">
          <SectionIntro
            eyebrow="Video di kategori ini"
            title={`Beberapa project ${currentCategory.shortTitle.toLowerCase()} juga hadir dalam format video.`}
            description="Video membantu menangkap suasana, gerak, dan emosi dengan rasa yang berbeda dari foto, tapi tetap satu karakter."
          />
          <div className="video-grid video-grid--compact">
            {categoryVideos.map((project) => (
              <VideoCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      ) : null}

      <CTASection
        description="Setiap kategori masih bisa disesuaikan lagi berdasarkan lokasi, durasi, shot list, dan kebutuhan video."
        eyebrow="Bisa disesuaikan"
        primary={{ label: "Hubungi Kami", to: "/contact" }}
        secondary={{ label: "Lihat Harga", to: "/pricing" }}
        title={`Butuh paket ${currentCategory.shortTitle.toLowerCase()} yang lebih pas dengan kebutuhanmu?`}
      />
    </AnimatedPage>
  );
}
