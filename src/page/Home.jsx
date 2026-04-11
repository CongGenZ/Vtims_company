import React from 'react'
import { useState } from 'react'
import CarouselImage from '../components/CarouselImage'
import { ArrowRightOutlined } from "@ant-design/icons";
import {services} from "../data/data"
// import Section from '../components/section'
import Service from '../components/Service'
import Who from '../components/Who'
import CoreValue from '../components/CoreValue'
import Team from '../components/Team'
import CusLoop from '../components/CusLoop'
// import members from '../data/data';
import { dataimage } from '../data/data';
import { solutions } from '../data/data'; 
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'

import { Autoplay } from 'swiper/modules';
const Home = () => {
  
  const [active,setActive] = useState("Đổi mới hệ thống");
  return (
    <div>
      <CarouselImage/>
             {/* ServiceSection  */}




<div className="bg-gray-100 p-16  dark:bg-gray-900">

      {/* Title */}
      <div className="text-center mb-12">

        <h1 className="text-4xl font-bold text-slate-800 mb-3 dark:text-white">
          Tăng tốc chuyển đổi số với các dịch vụ của VTIMS
        </h1>

        <p className="text-gray-500">
          Đồng hành cùng doanh nghiệp trên hành trình DX
        </p>

      </div>

      {/* Grid */}
      <div className="grid 
                      grid-cols-1 
                      sm:grid-cols-2 
                      lg:grid-cols-3 
                      gap-6
                      md:gap-10
                      lg:gap-16">

        {services.map((column,index)=>(

          <div key={index} className="space-y-6 dark:text-white ">

            {column.map((item)=>(

              <div
                key={item}

                onClick={()=>setActive(item)}

                className={`
                  dark:bg-white/10
                  hover:bg-gradient-to-r from-orange-600 to-orange-800 hover:text-white rounded-xl border-none shadow-lg 
                flex 
                justify-between 
                items-center 
                p-6
                border-b
                cursor-pointer
                transition
                duration-1000

                ${active===item 
                  ? "bg-gradient-to-r from-orange-600 to-orange-800 text-white rounded-xl border-none shadow-lg"
                  : "hover:text-orange-500"
                }

                `}
              >

                <span className="font-semibold">
                  {item}
                </span>

                <ArrowRightOutlined/>

              </div>
            ))}

          </div>
        ))}

      </div>
    </div>



      
    {/* đối tác kĩ thuật toàn cầu  */}
    <div className='py-24 bg-white dark:bg-gray-900' id='partners'>
                   <h2 className="text-4xl font-bold mb-4 dark:text-white text-center">
                     Đối tác kĩ thuật toàn cầu của VTIMS
                        </h2> 

                        {/* render */}

                        <div className="max-w-7xl mx-auto px-6">

        <Swiper
          modules={[Autoplay]}
          spaceBetween={30}
          slidesPerView={5}
          autoplay={{ delay: 2000 }}
          loop={true}
          breakpoints={{
            320:{slidesPerView:1},
            640:{slidesPerView:2},
            1024:{slidesPerView:3},
            1280:{slidesPerView:5}
          }}
          preventClicks={true}
          CarouselImagess={true}
        >

          {dataimage.map((img)=>(
            <SwiperSlide key={img.id}>

              <div 
              // className='bg-white dark:bg-gray-800 p-6 rounded-3xl border border-gray-100 dark:border-gray-700 text-center hover:shadow-xl transition-all duration-300'
              >

                <div 
                className='w-28 h-28 rounded-full mx-auto mb-4 overflow-hidden'
                >
                  <img 
                    src={img.cty}
                    // alt={member.name}
                    className='w-full h-full object-cover'
                  />
                </div>

                {/* <h4 className='font-bold text-lg dark:text-white'>
                  {member.name}
                </h4>

                <p className='text-orange-500 text-sm'>
                  {member.position}
                </p> */}

              </div>

            </SwiperSlide>
          ))}

        </Swiper>

      </div>


    </div>




<section className="py-16 bg-slate-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Phần tiêu đề */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a2b4b] dark:text-white mb-4">
            Giải pháp tùy chỉnh cho các ngành
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Sẵn sàng đáp ứng nhu cầu chuyển đổi số riêng biệt của từng doanh nghiệp
          </p>
        </div>

        {/* Lưới Grid lặp qua mảng solutions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {solutions.map((item, index) => (
            <div 
              key={index}
              className="bg-white dark:bg-gray-800 rounded-2xl p-10 flex flex-col items-center justify-center 
                         shadow-sm border border-transparent
                         hover:shadow-xl hover:border-orange-500  hover:-translate-y-2 hover:bg-orange-500 
                         transition-all duration-300 cursor-pointer group"
            >
              {/* Vùng chứa Icon */}
              <div className="w-20 h-20 mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <img 
                  src={item.icon} 
                  alt={item.title} 
                  className="w-full h-full object-contain dark:invert-[0.1] dark:brightness-200 hover:text-white transition-colors" 
                />
              </div>

              {/* Tiêu đề ngành */}
              <h3 className="text-[17px] font-bold text-gray-800 dark:text-gray-100 text-center group-hover:text-white transition-colors">
                {item.title}
              </h3>
            </div>
          ))}
        </div>

      </div>
    </section>

      {/* <Section/>
      <Service/>
      <Who/>
      <CoreValue/>
      <Team/>
      <CusLoop/> */}
    </div>
  )
}
export default Home
