import { motion } from "motion/react";
import { Link } from "react-router-dom";

export function VideoCard({ project, featured = false }) {
  return (
    <motion.article
      className={`video-card ${featured ? "video-card--featured" : ""}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="video-card__media">
        <video controls playsInline poster={project.videoPoster} preload="metadata">
          <source src={project.videoUrl} type="video/mp4" />
        </video>
      </div>
      <div className="video-card__body">
        <div className="video-card__meta">
          <span className="eyebrow">{project.videoLabel || "Video Highlight"}</span>
          <span>{project.location}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.videoDescription || project.excerpt}</p>
        <Link className="video-card__link" to={`/portfolio/${project.category}/${project.slug}`}>
          Lihat detail project
        </Link>
      </div>
    </motion.article>
  );
}
