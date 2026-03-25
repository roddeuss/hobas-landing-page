import { useState } from "react";
import { AnimatedPage } from "../components/common/AnimatedPage";
import { FAQAccordion } from "../components/common/FAQAccordion";
import { SectionIntro } from "../components/common/SectionIntro";
import { faqs, siteMeta } from "../data/site";

const initialForm = {
  name: "",
  clientType: "Wedding",
  date: "",
  location: "",
  budget: "",
  message: ""
};

export function ContactPage() {
  const [formData, setFormData] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatedPage>
      <section className="page-hero container">
        <div className="page-hero__content">
          <span className="eyebrow">Hubungi Kami</span>
          <h1>Ceritakan kebutuhanmu, kirim tanggal acaranya, dan kita tentukan paket yang paling pas.</h1>
          <p>
            Baik untuk kebutuhan personal, pasangan, maupun brand, langkah awalnya selalu sama: memahami mood, timeline,
            dan hasil visual yang kamu butuhkan.
          </p>
        </div>
        <div className="page-hero__media">
          <img alt="Kontak HOBAS PHOTOGRAPY" src={siteMeta.heroImage} />
        </div>
      </section>

      <section className="section container contact-grid">
        <div className="contact-panel">
          <SectionIntro
            eyebrow="Kontak langsung"
            title="Cara paling cepat adalah langsung hubungi kami."
            description="Silakan isi form di samping, atau langsung klik WhatsApp dan alamat di bawah ini."
          />
          <div className="contact-links contact-links--stack">
            {siteMeta.socials.map((item) => (
              <a className="contact-link" href={item.href} key={item.label} rel="noreferrer" target="_blank">
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </a>
            ))}
          </div>
          <div className="info-card">
            <span className="eyebrow">Respon tercepat</span>
            <h3>WhatsApp adalah jalur tercepat untuk menghubungi HOBAS PHOTOGRAPY.</h3>
            <p>Kalau ada kebutuhan yang mendesak, langsung klik WhatsApp di atas dan kirim pesan.</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              <span>Nama</span>
              <input name="name" onChange={handleChange} placeholder="Nama lengkap" value={formData.name} />
            </label>
            <label>
              <span>Jenis Layanan</span>
              <select name="clientType" onChange={handleChange} value={formData.clientType}>
                <option>Wedding</option>
                <option>Prewedding</option>
                <option>Event & Brand</option>
              </select>
            </label>
            <label>
              <span>Tanggal</span>
              <input name="date" onChange={handleChange} type="date" value={formData.date} />
            </label>
            <label>
              <span>Lokasi</span>
              <input
                name="location"
                onChange={handleChange}
                placeholder="Kota atau venue"
                value={formData.location}
              />
            </label>
            <label>
              <span>Budget</span>
              <input
                name="budget"
                onChange={handleChange}
                placeholder="Mulai dari..."
                value={formData.budget}
              />
            </label>
            <label className="is-full">
              <span>Pesan</span>
              <textarea
                name="message"
                onChange={handleChange}
                placeholder="Ceritakan kebutuhan acara, mood visual, dan hal yang ingin diliput."
                rows="6"
                value={formData.message}
              />
            </label>
          </div>
          <button className="button" type="submit">
            Kirim Pesan
          </button>
          <p className="form-note">
            Form ini masih berupa demo dan siap dihubungkan ke WhatsApp, email, Formspree, atau backend lain nanti.
          </p>
          {submitted ? (
            <div className="form-success">Pesan berhasil disiapkan. Langkah berikutnya adalah menghubungkan form ini ke email atau backend.</div>
          ) : null}
        </form>
      </section>

      <section className="section container">
        <SectionIntro
          eyebrow="Sebelum menghubungi"
          title="Beberapa pertanyaan umum yang sering ditanyakan sebelum booking."
          description="Bagian ini merangkum hal-hal yang biasanya ingin diketahui sebelum memastikan tanggal."
        />
        <FAQAccordion items={faqs} />
      </section>
    </AnimatedPage>
  );
}
