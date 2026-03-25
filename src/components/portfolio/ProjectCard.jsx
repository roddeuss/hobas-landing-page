import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { HiOutlineArrowUpRight } from "react-icons/hi2";
import { categories } from "../../data/site";

export function ProjectCard({ project }) {
  const category = categories.find((item) => item.slug === project.category);

  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
    >
      <Link to={`/portfolio/${project.category}/${project.slug}`}>
        <div className="project-card__media">
          {project.videoUrl ? <span className="project-card__badge">Foto + Video</span> : null}
          <img alt={project.title} src={project.coverImage} />
        </div>
        <div className="project-card__body">
          <div className="project-card__meta">
            <span>{category?.shortTitle}</span>
            <span>{project.location}</span>
          </div>
          <div className="project-card__title">
            <h3>{project.title}</h3>
            <HiOutlineArrowUpRight />
          </div>
          <p>{project.excerpt}</p>
        </div>
      </Link>
    </motion.article>
  );
}
