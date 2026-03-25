import { AnimatedPage } from "../components/common/AnimatedPage";
import { CTASection } from "../components/common/CTASection";
import { FAQAccordion } from "../components/common/FAQAccordion";
import { SectionIntro } from "../components/common/SectionIntro";
import { PricingCard } from "../components/pricing/PricingCard";
import { faqs, services } from "../data/site";

const bookingNotes = [
  "Timeline custom dan liputan multi-hari tersedia.",
  "Transportasi, akomodasi, dan kebutuhan produksi khusus dihitung terpisah.",
  "Paket foto saja maupun foto plus video bisa disesuaikan per project."
];

const pricingReasons = [
  "Komunikasi dibuat jelas dari awal supaya tidak ada kebingungan saat hari acara.",
  "Arahan diberikan secukupnya agar hasil tetap rapi tanpa membuat klien merasa kaku.",
  "Hasil akhir disiapkan bukan hanya untuk dilihat sekarang, tapi juga tetap enak dinikmati beberapa tahun ke depan."
];

const pricingCover =
  "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=80";

export function PricingPage() {
  return (
    <AnimatedPage>
      <section className="page-hero container">
        <div className="page-hero__content">
          <span className="eyebrow">Harga</span>
          <h1>Harga awal yang jelas, tetap fleksibel untuk disesuaikan dengan kebutuhan acara.</h1>
          <p>
            Paket di bawah ini memberi gambaran harga mulai dari, sambil tetap membuka ruang untuk penyesuaian durasi,
            lokasi, dan deliverables.
          </p>
        </div>
        <div className="page-hero__media">
          <img alt="Harga HOBAS PHOTOGRAPY" src={pricingCover} />
        </div>
      </section>

      <section className="section container">
        <div className="pricing-grid">
          {services.map((service) => (
            <PricingCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      <section className="section container info-columns">
        <div className="info-card">
          <span className="eyebrow">Yang selalu dijaga</span>
          <h3>Komunikasi yang jelas, arahan yang tenang, dan hasil akhir yang rapi.</h3>
          <p>
            Harga memang penting untuk dipahami, tapi pengalaman selama proses juga sama pentingnya. Karena itu setiap
            project dijaga agar tetap terstruktur, nyaman, dan profesional dari awal sampai hasil dikirim.
          </p>
        </div>
        <div className="info-card">
          <span className="eyebrow">Catatan</span>
          <ul className="feature-list feature-list--compact">
            {bookingNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section container">
        <SectionIntro
          eyebrow="Kenapa klien nyaman"
          title="Bukan hanya soal harga, tapi juga soal rasa aman selama prosesnya."
          description="Hal-hal kecil ini sering jadi alasan kenapa calon klien akhirnya lebih yakin untuk booking."
        />
        <div className="value-grid">
          {pricingReasons.map((item) => (
            <article className="value-card" key={item}>
              <p>{item}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section container">
        <SectionIntro
          eyebrow="FAQ"
          title="Beberapa pertanyaan yang paling sering ditanyakan sebelum booking."
          description="Bagian ini dibuat singkat supaya halaman harga tetap jelas dan mudah dibaca."
        />
        <FAQAccordion items={faqs} />
      </section>

      <CTASection
        description="Kirim tanggal acara, lokasi, dan kebutuhan utamanya. Nanti penawaran akhirnya bisa disesuaikan dengan timeline dan hasil yang kamu inginkan."
        eyebrow="Butuh penawaran custom?"
        primary={{ label: "Hubungi Kami", to: "/contact" }}
        secondary={{ label: "Lihat Portofolio", to: "/portfolio" }}
        title="Kalau paket awalnya sudah mendekati, langkah berikutnya adalah menyesuaikannya."
      />
    </AnimatedPage>
  );
}
