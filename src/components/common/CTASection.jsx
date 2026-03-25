import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi2";

export function CTASection({
  eyebrow,
  title,
  description,
  primary,
  secondary
}) {
  return (
    <motion.section
      className="cta-panel container"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="cta-panel__content">
        {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <div className="button-row">
        <Link className="button" to={primary.to}>
          {primary.label}
          <HiOutlineArrowRight />
        </Link>
        {secondary ? (
          <Link className="button button--ghost" to={secondary.to}>
            {secondary.label}
          </Link>
        ) : null}
      </div>
    </motion.section>
  );
}
