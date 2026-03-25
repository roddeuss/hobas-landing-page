import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineXMark
} from "react-icons/hi2";

export function EditorialGallery({ images, title }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const items = useMemo(
    () =>
      images.map((image, index) => ({
        image,
        shape:
          index % 5 === 0
            ? "is-wide"
            : index % 5 === 2
              ? "is-tall"
              : ""
      })),
    [images]
  );

  useEffect(() => {
    if (activeIndex === null) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
      }
      if (event.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, images.length]);

  return (
    <>
      <div className="editorial-gallery">
        {items.map((item, index) => (
          <button
            className={`editorial-gallery__item ${item.shape}`}
            key={`${item.image}-${index}`}
            onClick={() => setActiveIndex(index)}
            type="button"
          >
            <img alt={`${title} ${index + 1}`} src={item.image} />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {activeIndex !== null ? (
          <motion.div
            animate={{ opacity: 1 }}
            className="lightbox"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
          >
            <button
              aria-label="Close lightbox"
              className="lightbox__close"
              onClick={() => setActiveIndex(null)}
              type="button"
            >
              <HiOutlineXMark />
            </button>
            <button
              aria-label="Previous image"
              className="lightbox__nav lightbox__nav--prev"
              onClick={() =>
                setActiveIndex((prev) => (prev - 1 + images.length) % images.length)
              }
              type="button"
            >
              <HiOutlineChevronLeft />
            </button>
            <motion.img
              alt={`${title} preview`}
              className="lightbox__image"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              key={images[activeIndex]}
              src={images[activeIndex]}
              transition={{ duration: 0.25 }}
            />
            <button
              aria-label="Next image"
              className="lightbox__nav lightbox__nav--next"
              onClick={() => setActiveIndex((prev) => (prev + 1) % images.length)}
              type="button"
            >
              <HiOutlineChevronRight />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
