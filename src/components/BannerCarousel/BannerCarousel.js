import React from "react";
import Slider from "react-slick"; // react-slick carousel
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import "./BannerCarousel.css";

function BannerCarousel() {
  const banners = [
    "https://via.placeholder.com/1400x400/FF3F6C/ffffff?text=Banner+1",
    "https://via.placeholder.com/1400x400/ff9f43/ffffff?text=Banner+2",
    "https://via.placeholder.com/1400x400/1dd1a1/ffffff?text=Banner+3"
  ];

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1
  };

  return (
    <Slider {...settings} className="banner-slider">
      {banners.map((url, idx) => (
        <div key={idx}>
          <img src={url} alt={`banner-${idx}`} className="banner-image" />
        </div>
      ))}
    </Slider>
  );
}

export default BannerCarousel;
