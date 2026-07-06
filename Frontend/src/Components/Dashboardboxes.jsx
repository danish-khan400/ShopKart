import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation} from 'swiper/modules';

const Dashboardboxes = () => {
  return (
     <div className="w-full">
         <Swiper
    slidesPerView={3}
    spaceBetween={30}
    navigation={true}
    modules={[Navigation]}
  >
    <SwiperSlide>
          <div className="bg-white p-5 rounded-xl shadow border">
            <h3 className="text-gray-500 text-sm">New Orders</h3>
            <h2 className="text-3xl font-bold mt-3">1,390</h2>

            <div className="mt-4">
              <span className="text-green-600 font-semibold">
                +32.40%
              </span>
              <p className="text-sm text-gray-600">Increased</p>
              <p className="text-xs text-gray-400">last month</p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="bg-white p-5 rounded-xl shadow border">
            <h3 className="text-gray-500 text-sm">Sales</h3>
            <h2 className="text-3xl font-bold mt-3">$57,890</h2>

            <div className="mt-4">
              <span className="text-red-600 font-semibold">
                -4.40%
              </span>
              <p className="text-sm text-gray-600">Decreased</p>
              <p className="text-xs text-gray-400">last month</p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="bg-white p-5 rounded-xl shadow border">
            <h3 className="text-gray-500 text-sm">Revenue</h3>
            <h2 className="text-3xl font-bold mt-3">$12,390</h2>

            <div className="mt-4">
              <span className="text-green-600 font-semibold">
                +32.40%
              </span>
              <p className="text-sm text-gray-600">Increased</p>
              <p className="text-xs text-gray-400">last month</p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="bg-white p-5 rounded-xl shadow border">
            <h3 className="text-gray-500 text-sm">Customers</h3>
            <h2 className="text-3xl font-bold mt-3">4,560</h2>

            <div className="mt-4">
              <span className="text-green-600 font-semibold">
                +12.50%
              </span>
              <p className="text-sm text-gray-600">Increased</p>
              <p className="text-xs text-gray-400">last month</p>
            </div>
          </div>
        </SwiperSlide>
    
  </Swiper>
     </div>
  )
}

export default Dashboardboxes