"use client";
import Image from "next/image";
import { useState } from "react";
import BannerSlider from "../others/BannerSlider";

const images = [
  "/image/img (1).png",
  "/image/img (2).png",
  "/image/img (3).png",
  "/image/img (4).png",
];

const rotation = ["45deg", "-50deg", "-140deg", "-225deg"];

export default function Banner() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className={`home_banner_section color_scheme_${activeIndex + 1}`}>
      <div className="container-xl">
        <div className="text_content">
          <h2 className="jb_heading">BREAKFAST</h2>
          <div className="rte text">
            <p>
              Breakfast, often referred to as the ‘most important meal of the
              day’, provides essential nutrients to kick start our day. It
              includes a variety of foods, like fruits, cereals, dairy products,
              and proteins, that contribute to a balanced diet.
            </p>
          </div>

          <BannerSlider images={images} setActiveIndex={setActiveIndex} />
        </div>

        <div className="slider_content">
          <div
            className="slide_wrapper"
            style={{ transform: `rotate(${rotation[activeIndex]})` }}
          >
            {images.map((image, index) => (
              <div className="slide_item" key={index}>
                <div className="imgbox_full">
                  <Image src={image} alt="" width={500} height={500} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
