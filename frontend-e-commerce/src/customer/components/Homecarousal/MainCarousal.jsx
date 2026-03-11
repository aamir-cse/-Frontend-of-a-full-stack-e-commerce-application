import React from "react";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import { MainCarouselData } from "./MainCarousalData";

const MainCarousal = () => {

  const responsive = {
    0: { items: 1 },
    768: { items: 1 },
    1024: { items: 1 }
  };

  const items = MainCarouselData.map((item, index) => (
    <div key={index} className="w-full">
      <img
        src={item.image}
        alt="carousel"
        className="-z-10 w-full h-[200px] sm:h-[300px] md:h-[400px] lg:h-[500px] object-cover"
        role="presentation"
      />
    </div>
  ));

  return (
    <div className="w-full">
      <AliceCarousel
        mouseTracking
        items={items}
        responsive={responsive}
        disableButtonsControls
        disableDotsControls={false}
        autoPlay
        autoPlayInterval={2000}
        infinite
      />
    </div>
  );
};

export default MainCarousal;