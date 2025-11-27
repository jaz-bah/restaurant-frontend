"use client";
import Image from "next/image";
import React, { useEffect } from "react";
import Swiper from "swiper";
import "swiper/css";
import { Navigation, Thumbs } from "swiper/modules";
import Icon from "../icons/Icon";

interface Props {
  images: string[];
  setActiveIndex: (index: number) => void;
}

export default function BannerSlider({ images, setActiveIndex }: Props) {
  const thumSliderRef = React.useRef(null);
  const mainSliderRef = React.useRef(null);

  useEffect(() => {
    if (!thumSliderRef.current || !mainSliderRef.current) return;

    const thumbSlider = new Swiper(thumSliderRef.current, {
      spaceBetween: 10,
      slidesPerView: 4,
      watchSlidesProgress: true,
    });

    const mainSlider = new Swiper(mainSliderRef.current, {
      modules: [Navigation, Thumbs],
      spaceBetween: 10,
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      thumbs: {
        swiper: thumbSlider,
      },
      on: {
        slideChange: (swiper) => {
          setActiveIndex(swiper.activeIndex);
        },
      },
    });

    return () => {
      if (mainSlider && mainSlider.destroy) {
        mainSlider.destroy(true, true);
      }
      if (thumbSlider && thumbSlider.destroy) {
        thumbSlider.destroy(true, true);
      }
    };
  }, []);
  return (
    <div className="swiper_content">
      <div ref={mainSliderRef} className="swiper jb_main_swiper">
        <div className="swiper-wrapper">
          {images.map((image, index) => (
            <div className="swiper-slide" key={index}>
              <div className="imgbox_full">
                <Image src={image} alt="" width={500} height={500} />
              </div>
            </div>
          ))}
        </div>
        <div className="swiper-button-prev">
          <Icon name="chev-left" />
        </div>
        <div className="swiper-button-next">
          <Icon name="chev-right" />
        </div>
      </div>
      <div ref={thumSliderRef} className="swiper jb_thumb_swiper">
        <div className="swiper-wrapper">
          {images.map((image, index) => (
            <div className="swiper-slide" key={index}>
              <div className="imgbox_full">
                <Image src={image} alt="" width={500} height={500} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
