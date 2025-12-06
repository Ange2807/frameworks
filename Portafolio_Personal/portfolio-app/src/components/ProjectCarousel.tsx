import { Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
type CarouselItem = {
  type: 'image' | 'video'
  src: string
  title: string
}

const ProjectCarousel = ({ media }: { media: CarouselItem[] }) => {
  return (
    <div className="project-carousel">
      <Swiper modules={[Navigation, Pagination]} navigation pagination={{ clickable: true }} loop>
        {media.map((item) => (
          <SwiperSlide key={`${item.title}-${item.src}`}>
            {item.type === 'image' ? (
              <img src={item.src} alt={item.title} loading="lazy" />
            ) : (
              <video src={item.src} controls preload="metadata" />
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default ProjectCarousel
