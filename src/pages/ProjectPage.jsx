import { Link, useParams } from "react-router-dom";
import { AnimatedPage } from "../components/common/AnimatedPage";
import { CTASection } from "../components/common/CTASection";
import { SectionIntro } from "../components/common/SectionIntro";
import { EditorialGallery } from "../components/portfolio/EditorialGallery";
import { ProjectCard } from "../components/portfolio/ProjectCard";
import { VideoCard } from "../components/portfolio/VideoCard";
import { categories, projects } from "../data/site";
import { NotFoundPage } from "./NotFoundPage";

export function ProjectPage() {
  const { category, slug } = useParams();
  const project = projects.find((item) => item.slug === slug && item.category === category);
  const currentCategory = categories.find((item) => item.slug === category);

  if (!project || !currentCategory) {
    return <NotFoundPage />;
  }

  const relatedProjects = projects
    .filter((item) => item.category === project.category && item.slug !== project.slug)
    .slice(0, 2);

  return (
    <AnimatedPage>
      <section className="project-hero">
        <img alt={project.title} src={project.coverImage} />
        <div className="project-hero__overlay container">
          <span className="eyebrow">{currentCategory.shortTitle}</span>
          <h1>{project.title}</h1>
          <p>{project.excerpt}</p>
          <div className="chip-row">
            <span className="chip">{project.location}</span>
            <span className="chip">{project.year}</span>
            <span className="chip">{currentCategory.shortTitle}</span>
          </div>
        </div>
      </section>

      <section className="section container project-detail-grid">
        <div>
          <SectionIntro
            eyebrow="Cerita project"
            title="Gambaran bagaimana suasana, ruang, dan ritme visualnya dibangun."
            description={project.story}
          />
        </div>
        <div className="info-card">
          <span className="eyebrow">Hasil yang didapat</span>
          <ul className="feature-list feature-list--compact">
            {project.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Link className="button button--ghost" to="/contact">
            Minta paket serupa
          </Link>
        </div>
      </section>

      <section className="section container">
        <SectionIntro
          eyebrow="Galeri"
          title="Susunan visual yang memberi ruang untuk detail, suasana, dan momen utama."
          description="Layout ini bisa langsung diisi dengan foto final client, diatur ulang per album, lalu dikembangkan jadi cerita yang lebih panjang."
        />
        <EditorialGallery images={project.gallery} title={project.title} />
      </section>

      {project.videoUrl ? (
        <section className="section container">
          <SectionIntro
            eyebrow="Versi video"
            title="Project ini juga punya versi video untuk menangkap gerak dan suasananya."
            description="Kalau foto membantu menyimpan satu momen, video membantu menjaga alur, ekspresi, dan rasa dari keseluruhan suasananya."
          />
          <VideoCard featured project={project} />
        </section>
      ) : null}

      {relatedProjects.length ? (
        <section className="section container">
          <SectionIntro
            eyebrow="Project terkait"
            title="Beberapa karya lain dari kategori yang sama."
            description="Cocok untuk pengunjung yang ingin melihat gaya visual serupa sebelum lanjut ke harga atau kontak."
          />
          <div className="project-grid project-grid--compact">
            {relatedProjects.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
        </section>
      ) : null}

      <CTASection
        description="Kalau kamu ingin mood visual seperti ini untuk acara atau sesi milikmu, langkah berikutnya cukup kirim detail kebutuhanmu."
        eyebrow="Tertarik dengan gaya ini?"
        primary={{ label: "Hubungi Kami", to: "/contact" }}
        secondary={{ label: "Lihat Harga", to: "/pricing" }}
        title="Mari buat project yang terasa dekat, rapi, dan enak dikenang."
      />
    </AnimatedPage>
  );
}
