import React, { useState, useRef } from "react";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";


const HomeSectionCarousel = ({ data , sectionName }) => {
  const carouselRef = useRef();   // 🔥 IMPORTANT
  const [activeIndex, setActiveIndex] = useState(0);

  const responsive = {
    0: { items: 1 },
    568: { items: 2 },
    768: { items: 3 },
    1024: { items: 4 },
    1280: { items: 5 },
  };

  const slidePrev = () => {
    carouselRef.current.slidePrev();   // 🔥 THIS FIXES IT
  };

  const slideNext = () => {
    carouselRef.current.slideNext();   // 🔥 THIS FIXES IT
  };

  const syncActiveIndexHandler = ({ item }) => setActiveIndex(item);

 const items = data.map((product) => (
    <div key={product.id} className="w-full p-2">
      <div className=' cursor-pointer flex flex-col items-center background-white rounded-lg shadow-lg overflow-hidden w-full h-full border border-black'>
        <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
        <h3 className="text-lg font-bold mt-2">{product.title}</h3>
        <p className="text-gray-600">{product.brand}</p>
      </div>
    </div>
  ));

  return (
    <div className="relative px-6 py-12 bg-gray-100">
       <h2 className="text-2xl font-extrabold mb-4 text-grey-800 py-5 text-left" >{sectionName}</h2>
      <AliceCarousel
        ref={carouselRef}   // 🔥 IMPORTANT
        mouseTracking
        items={items}
        disableButtonsControls
        disableDotsControls
        responsive={responsive}
        onSlideChanged={syncActiveIndexHandler}
      />

      {/* Left Arrow */}
      {activeIndex !== 0 && (
        <button
          onClick={slidePrev}
          className="absolute top-1/2 left-2 -translate-y-1/2 bg-white p-2 rounded-full shadow-md z-10"
        >
          <KeyboardArrowLeftIcon />
        </button>
      )}
      {console.log(items.length)}
      {/* Right Arrow */}
      {activeIndex !== items.length - 5 && (
        <button
          onClick={slideNext}
          className="absolute top-1/2 right-2 -translate-y-1/2 bg-white p-2 rounded-full shadow-md z-10"
        >
          <KeyboardArrowLeftIcon sx={{ transform: "rotate(180deg)" }} />
        </button>
      )}
    </div>
  );
};

export default HomeSectionCarousel;