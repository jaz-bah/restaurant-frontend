"use client";
import { useEffect, useRef } from "react";
import Swiper from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import 'swiper/css/effect-fade';
import { Navigation, Pagination, EffectFade } from "swiper/modules";
import TestimonialCard from "../cards/TestimonialCard";
import Icon from "../icons/Icon";

export default function Testimonial() {
  const swiperRef = useRef(null);

  useEffect(() => {
    if (!swiperRef.current) return;

    const swiper = new Swiper(swiperRef.current, {
      modules: [Navigation, Pagination, EffectFade],
      slidesPerView: 1,
      loop: true,
      // effect: "fade",
      pagination: {
        el: ".swiper-pagination",
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });
  }, []);
  return (
    <section className="testimonial_section">
      <div className="container">
        <div ref={swiperRef} className="swiper testimonial_slider">
          <div className="swiper-wrapper">
            <div className="swiper-slide">
              <TestimonialCard />
            </div>
            <div className="swiper-slide">
              <TestimonialCard />
            </div>
            <div className="swiper-slide">
              <TestimonialCard />
            </div>
          </div>

          <div className="naviagtions">
            <div className="swiper-button-prev">
              <Icon name="chev-left" />
            </div>
            <div className="swiper-button-next">
              <Icon name="chev-right" />
            </div>
          </div>

          <div className="swiper-pagination"></div>
        </div>
      </div>
    </section>
  );
}
