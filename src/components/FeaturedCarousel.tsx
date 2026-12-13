import { useState } from "react";
import { A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "../data/types";
import { ProjectPreview } from "./ProjectPreview";
import "swiper/css";

export function FeaturedCarousel({
  projects,
  onOpen,
}: {
  projects: Project[];
  onOpen: (project: Project) => void;
}) {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  return (
    <>
      <div className="carousel-controls featured-controls">
        <button
          type="button"
          className="icon-button"
          aria-label="Previous featured project"
          onClick={() => swiper?.slidePrev()}
        >
          <ArrowLeft size={17} />
        </button>
        <button
          type="button"
          className="icon-button"
          aria-label="Next featured project"
          onClick={() => swiper?.slideNext()}
        >
          <ArrowRight size={17} />
        </button>
      </div>
      <Swiper
        modules={[A11y]}
        onSwiper={setSwiper}
        spaceBetween={18}
        slidesPerView={1.12}
        breakpoints={{
          700: { slidesPerView: 2.1 },
          1020: { slidesPerView: 2.65 },
        }}
        a11y={{ enabled: true }}
        className="featured-swiper"
      >
        {projects.map((project, index) => (
          <SwiperSlide key={project.id}>
            <button
              className="featured-slide"
              onClick={() => onOpen(project)}
              type="button"
              aria-label={`Open featured project: ${project.title}`}
            >
              <ProjectPreview project={project} compact />
              <div className="featured-overlay">
                <span className="featured-number">0{index + 1} / FEATURED</span>
                <strong>{project.title}</strong>
                <span>
                  {project.category} <ArrowUpRight size={14} />
                </span>
              </div>
            </button>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}
