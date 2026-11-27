"use client"
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react"

// Import Swiper styles
import "swiper/css"
import "swiper/css/navigation"

// import required modules
import { Navigation, Autoplay } from "swiper/modules"
import { Button } from "../ui/button"
import { LuChevronLeft, LuChevronRight } from "react-icons/lu"

const TopSlider = () => {
  return (
    <div className="relative mx-auto max-w-360 px-5 py-2">
      <div className="absolute inset-0 z-50 flex items-center justify-between max-sm:hidden">
        <Button size="icon" variant="ghost" className="custom-prev">
          <LuChevronLeft />
        </Button>
        <Button size="icon" variant="ghost" className="custom-next">
          <LuChevronRight />
        </Button>
      </div>
      <Swiper
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        modules={[Navigation, Autoplay]}
        className="mySwiper text-primary"
      >
        <SwiperSlide className="text-center text-xs font-medium">
          FREE delivery & 40% Discount for next 3 orders! Place your 1st order
          in.
        </SwiperSlide>
        <SwiperSlide className="text-center text-xs font-medium">
          FREE delivery & 40% Discount for next 3 orders! Place your 1st order
          in.
        </SwiperSlide>
        <SwiperSlide className="text-center text-xs font-medium">
          FREE delivery & 40% Discount for next 3 orders! Place your 1st order
          in.
        </SwiperSlide>
      </Swiper>
    </div>
  )
}

export default TopSlider
