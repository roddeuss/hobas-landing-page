import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi2";
import { formatCurrency } from "../../utils/formatCurrency";

export function PricingCard({ service }) {
  return (
    <motion.article
      className="pricing-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="pricing-card__top">
        <div className="pricing-card__header">
          <span className="eyebrow">{service.name}</span>
          {service.badge ? <span className="pricing-card__badge">{service.badge}</span> : null}
        </div>
        <div className="pricing-card__price-block">
          <span className="pricing-card__label">Mulai dari</span>
          <h3>{formatCurrency(service.startingPrice)}</h3>
          <span className="pricing-card__price-note">Harga awal dan masih bisa disesuaikan dengan kebutuhan acara.</span>
        </div>
        <p>{service.summary}</p>
      </div>

      <div className="pricing-card__ideal-for">
        <strong>Cocok untuk</strong>
        <p>{service.idealFor}</p>
      </div>

      <ul className="feature-list">
        {service.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>

      <div className="pricing-card__highlight">
        <strong>Kenapa paket ini menarik</strong>
        <p>{service.highlight}</p>
      </div>

      <div className="pricing-card__addons">
        <span>Add-on populer</span>
        <div className="pricing-card__tag-list">
          {service.addons.map((addon) => (
            <span className="pricing-card__tag" key={addon}>
              {addon}
            </span>
          ))}
        </div>
      </div>

      <Link className="button button--ghost pricing-card__cta" to="/contact">
        {service.ctaLabel || "Cek ketersediaan"}
        <HiOutlineArrowRight />
      </Link>
    </motion.article>
  );
}
