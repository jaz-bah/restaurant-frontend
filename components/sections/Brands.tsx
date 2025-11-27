import React from "react";
import BrandSlider from "../others/BrandSlider";

export default function Brands() {
  return (
    <section className="brands_section">
      <div className="">
        <div className="heading_box">
          <h3 className="jb_subheading">Partners & Clients</h3>
          <h2 className="jb_heading">We work with the best pepole</h2>
        </div>
        <BrandSlider />
      </div>
    </section>
  );
}
