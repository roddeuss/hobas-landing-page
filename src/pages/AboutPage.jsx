import { AnimatedPage } from "../components/common/AnimatedPage";
import { CTASection } from "../components/common/CTASection";
import { SectionIntro } from "../components/common/SectionIntro";
import { processSteps, siteMeta } from "../data/site";

const values = [
  {
    title: "Emosi yang Jujur",
    description:
      "Tujuannya bukan hanya membuat foto yang indah, tetapi juga menjaga rasa dan suasana dari momen itu sendiri."
  },
  {
    title: "Framing Editorial",
    description:
      "Setiap frame disusun dengan sengaja agar hasil akhir terasa rapi, elegan, dan tetap relevan dalam jangka panjang."
  },
  {
    title: "Arahan yang Tenang",
    description:
      "Arahannya tetap halus dan jelas, supaya klien merasa nyaman dan hasil fotonya tetap terlihat natural."
  }
];

const trustNotes = [
  "Berbasis di Jakarta dan tersedia untuk liputan ke berbagai kota",
  "Melayani pasangan, klien personal, dan kebutuhan corporate atau brand",
  "Hasil visual dirancang untuk disimpan, dicetak, dan dibagikan dengan tetap rapi"
];

export function AboutPage() {
  return (
    <AnimatedPage>
      <section className="page-hero container">
        <div className="page-hero__content">
          <span className="eyebrow">Tentang</span>
          <h1>Pendekatan visual yang dibangun dari suasana, detail, dan emosi yang nyata.</h1>
          <p>
            HOBAS PHOTOGRAPY berfokus pada hasil yang terasa sinematik, elegan, dan tetap jujur secara emosional.
            Pendekatannya sederhana: cukup terarah untuk terlihat indah, cukup natural untuk tetap terasa asli.
          </p>
        </div>
        <div className="page-hero__media">
          <img alt="Tentang HOBAS PHOTOGRAPY" src={siteMeta.heroSecondary} />
        </div>
      </section>

      <section className="section container">
        <SectionIntro
          eyebrow="Filosofi utama"
          title="Hasil akhir harus terasa rapi, tetapi tetap terasa seperti ceritamu sendiri."
          description="Itu berarti ritme yang tenang, komposisi yang bermakna, dan proses edit yang timeless, bukan sekadar mengikuti tren."
        />
        <div className="value-grid">
          {values.map((value) => (
            <article className="value-card" key={value.title}>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section container story-split">
        <div className="story-split__panel">
          <SectionIntro
            eyebrow="Alur kerja"
            title="Dari awal diskusi sampai hasil akhir dikirim, prosesnya dibuat jelas dan personal."
            description="Setiap project dimulai dari memahami mood, timeline, dan jenis hasil visual yang paling penting untuk klien."
          />
        </div>
        <div className="process-grid">
          {processSteps.map((step, index) => (
            <article className="process-card" key={step.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section container info-columns">
        <div className="info-card">
          <span className="eyebrow">Gaya bekerja</span>
          <h3>Tenang saat proses, jelas saat komunikasi, rapi di hasil akhir.</h3>
          <p>
            Hari pengambilan seharusnya tidak terasa chaotic atau terlalu diarahkan. Fokusnya adalah menjaga flow,
            membangun rasa nyaman, dan merekam momen dengan konsisten.
          </p>
        </div>
        <div className="info-card">
          <span className="eyebrow">Kenapa banyak klien cocok</span>
          <ul className="feature-list feature-list--compact">
            {trustNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection
        description="Lihat karya pilihan, cek detail layanan, atau langsung ceritakan kebutuhanmu lewat halaman kontak."
        eyebrow="Langkah berikutnya"
        primary={{ label: "Lihat Portofolio", to: "/portfolio" }}
        secondary={{ label: "Hubungi Kami", to: "/contact" }}
        title="Portofolio ini menunjukkan range karya, tapi prosesnya tetap personal."
      />
    </AnimatedPage>
  );
}
