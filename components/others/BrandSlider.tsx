"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import Swiper from "swiper";
import "swiper/css";
import { Autoplay } from "swiper/modules";

const brands = [
  "/image/brand.png",
  "/image/brands (1).png",
  "/image/brands (2).png",
  "/image/brands (3).png",
  "/image/brands (4).png",
  "/image/brands (5).png",
  "/image/brand.png",
  "/image/brands (1).png",
  "/image/brands (2).png",
  "/image/brands (3).png",
  "/image/brands (4).png",
  "/image/brands (5).png",
  "/image/brand.png",
  "/image/brands (1).png",
  "/image/brands (2).png",
  "/image/brands (3).png",
  "/image/brands (4).png",
  "/image/brands (5).png",
];

export default function BrandSlider() {
  const swiperRef = useRef(null);

  useEffect(() => {
    if (!swiperRef.current) return;

    const swiper = new Swiper(swiperRef.current, {
      modules: [Autoplay],
      slidesPerView: "auto",
      loop: true,
      speed: 3000,
      spaceBetween: 20,
      autoplay: {
        delay: 0,
        disableOnInteraction: false,
      },
      breakpoints: {
        768: {
          spaceBetween: 70,
        },
      },
    });
  }, []);
  return (
    <div ref={swiperRef} className="swiper brand_slider">
      <div className="swiper-wrapper">
        {brands.map((brand, index) => (
          <div className="swiper-slide" key={index}>
            <div className="imgbox_full">
              <Image src={brand} alt="" width={200} height={200} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
