import { motion } from "motion/react";
import { HiOutlinePlusSmall } from "react-icons/hi2";

export function FAQAccordion({ items }) {
  return (
    <motion.div
      className="faq-list"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {items.map((item) => (
        <details className="faq-item" key={item.question}>
          <summary>
            <span>{item.question}</span>
            <HiOutlinePlusSmall />
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </motion.div>
  );
}
