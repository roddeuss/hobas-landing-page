import { motion } from "motion/react";
import clsx from "clsx";

export function SectionIntro({ eyebrow, title, description, align = "left" }) {
  return (
    <motion.div
      className={clsx("section-intro", align === "center" && "is-centered")}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </motion.div>
  );
}
