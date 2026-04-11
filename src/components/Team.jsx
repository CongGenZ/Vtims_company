import React from 'react'
import {members} from '../data/data.js'

import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'

import { Autoplay } from 'swiper/modules'

const Team = () => {
  return (
    <section className='py-24 bg-white dark:bg-gray-900' id='team'>

      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4 dark:text-white">
                  Đội ngũ của chúng tôi
        </h2>

        <p className="text-slate-500 max-w-2xl mx-auto">
          Expert minds leading our mission
        </p>
      </div>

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
        >

          {members.map((member)=>(
            <SwiperSlide key={member.id}>

              <div className='bg-white dark:bg-gray-800 p-6 rounded-3xl border border-gray-100 dark:border-gray-700 text-center hover:shadow-xl transition-all duration-300'>

                <div className='w-28 h-28 rounded-full mx-auto mb-4 overflow-hidden'>
                  <img 
                    src={member.image}
                    alt={member.name}
                    className='w-full h-full object-cover'
                  />
                </div>

                <h4 className='font-bold text-lg dark:text-white'>
                  {member.name}
                </h4>

                <p className='text-orange-500 text-sm'>
                  {member.position}
                </p>

              </div>

            </SwiperSlide>
          ))}

        </Swiper>

      </div>

    </section>
  )
}

export default Team