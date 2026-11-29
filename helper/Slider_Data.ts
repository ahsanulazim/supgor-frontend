interface Slider {
  id: number
  image: {
    desktop: string
    mobile: string
  }
  title: string
  description: string
  price: number
}

export const sliders: Slider[] = [
  {
    id: 0,
    image: {
      desktop: "/assets/carousel/carousel-1-lg.webp",
      mobile: "/assets/carousel/carousel-1-sm.jpg",
    },
    title: "Curated marketplace collections built for quality everyday living.",
    description:
      "Carefully curated products from trusted sellers, designed to deliver quality, value, and a seamless shopping experience for everyday needs.",
    price: 24.99,
  },
  {
    id: 1,
    image: {
      desktop: "/assets/carousel/carousel-2-lg.webp",
      mobile: "/assets/carousel/carousel-2-sm.jpg",
    },
    title: "Smart marketplace essentials created for modern daily needs.",
    description:
      "Carefully curated products from trusted sellers, designed to deliver quality, value, and a seamless shopping experience for everyday needs.",
    price: 42.99,
  },
]
