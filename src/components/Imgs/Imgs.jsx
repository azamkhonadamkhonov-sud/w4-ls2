import React, { memo } from 'react'
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from "swiper/react";

export default memo(function Imgs({images}) {
  return (
    <>
    <Swiper className="mySwiper"
    loop
    spaceBetween={30}
    centeredSlides={true}
    autoplay={{
      delay: 2500,
      disableOnInteraction: false,
    }}
    modules={[Autoplay]}
    >
        {images.map((img) => (
          <SwiperSlide key={img.id}>
            <img  src={"https://to-dos-api.softclub.tj/images/" + img?.imageName} alt="" />
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  )
})
