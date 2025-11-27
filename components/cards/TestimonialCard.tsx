import React from "react";

export default function TestimonialCard() {
  return (
    <div className="testimonial_card">
      <div className="content_wrapper">
        <div className="text_content">
          <h2 className="title">Customer Feedback</h2>
          <div className="rte text">
            <p>
              Fresh, flavorful, and just the right amount of heat. The tuna was
              buttery, the rice well-seasoned, and the chili mayo added a great
              kick. A must-try for sushi lovers.
            </p>
          </div>

          <div className="profile_box">
            <div className="imgbox">
              <img src="/image/profile.png" alt="" />
            </div>
            <div className="text_box">
              <h2 className="name">Tayyab Sohail</h2>
              <h3 className="role">UX/UI Designer</h3>
            </div>
          </div>
        </div>
        <div className="img_content">
          <div className="imgbox">
            <img src="/image/testimonial.png" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
}
