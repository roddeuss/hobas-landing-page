import { motion } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

export function TestimonialCarousel({ testimonials }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <Swiper
        className="testimonial-swiper"
        modules={[Autoplay, Pagination]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        spaceBetween={24}
        breakpoints={{
          0: { slidesPerView: 1 },
          768: { slidesPerView: 1.25 },
          1024: { slidesPerView: 1.8 }
        }}
      >
        {testimonials.map((item) => (
          <SwiperSlide key={item.name}>
            <article className="testimonial-card">
              <p className="testimonial-card__quote">"{item.quote}"</p>
              <div className="testimonial-card__meta">
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </motion.div>
  );
}
