"use client"

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react"

// Import Swiper styles
import "swiper/css"
import "swiper/css/pagination"

// import required modules
import { Pagination, Autoplay } from "swiper/modules"
import { sliders } from "@/helper/Slider_Data"
import { Button } from "../ui/button"

const HeroCarousel = () => {
  return (
    <Swiper
      pagination={true}
      autoplay={{
        delay: 2500,
        disableOnInteraction: true,
      }}
      loop={true}
      modules={[Pagination, Autoplay]}
      className="mySwiper hero-swiper"
    >
      {sliders.map((slider) => (
        <SwiperSlide key={slider.id}>
          <div className="relative">
            <div className="absolute inset-0 flex md:items-center">
              <div className="mx-auto w-full max-w-360 px-5">
                <div className="max-md:pt-5 max-md:text-center md:max-w-xl">
                  <div className="space-y-3 xs:space-y-5">
                    <h1 className="text-2xl leading-7 font-black text-pretty text-primary xs:text-4xl xs:leading-10 lg:text-5xl lg:leading-15">
                      {slider.title}
                    </h1>
                    <p className="text-primary max-xs:hidden max-lg:text-sm">
                      {slider.description}
                    </p>
                    <div className="flex items-center gap-5 max-md:justify-center md:gap-8">
                      <Button size="xl">Shop Now</Button>
                      <p className="font-barlow-condensed text-4xl font-bold text-green-700">
                        ${slider.price}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <picture>
              <source
                media="(min-width: 768px)"
                srcSet={slider.image.desktop}
              />
              <img src={slider.image.mobile} alt={slider.title} />
            </picture>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}

export default HeroCarousel
