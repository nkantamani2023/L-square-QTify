
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

import LeftNavigation from "../LeftNavigation/LeftNavigation";
import RightNavigation from "../RightNavigation/RightNavigation";

import styles from "./Carousel.module.css";

function Carousel({ data, renderItem }) {
  const [swiper, setSwiper] = useState(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const updateNavigation = (instance) => {
    setIsBeginning(instance.isBeginning);
    setIsEnd(instance.isEnd);
  };

  return (
    <div className={styles.carousel}>
      <LeftNavigation
        hidden={!swiper || isBeginning}
        onClick={() => swiper?.slidePrev()}
      />

      <RightNavigation
        hidden={!swiper || isEnd}
        onClick={() => swiper?.slideNext()}
      />

     
<Swiper
  spaceBetween={24}
  slidesPerView="auto"
  onSwiper={(instance) => {
    setSwiper(instance);
    updateNavigation(instance);
  }}
  onSlideChange={updateNavigation}
  onResize={updateNavigation}
>
  {data.map((item) => (
    <SwiperSlide key={item.id} style={{ width: "120px" }}>
      {renderItem(item)}
    </SwiperSlide>
  ))}
</Swiper>

    </div>
  );
}

export default Carousel;
