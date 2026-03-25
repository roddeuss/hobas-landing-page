import { motion } from "motion/react";
import clsx from "clsx";

export function AnimatedPage({ children, className }) {
  return (
    <motion.main
      className={clsx("page-shell", className)}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.main>
  );
}
