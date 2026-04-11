import React from 'react'
import vtims_banner from "../assets/vtims_banner.jpg"
import m1 from "../assets/m1.png"
import m2 from "../assets/m2.png"
import CoreValue from '../components/CoreValue'
import Team from '../components/Team'
import TechStack from '../components/TechStack'
import CusLoop from '../components/CusLoop'
import {steps} from '../data/data.js'

const About = () => {
  return (
    <div>
     
     {/* banner */}
     <div className="w-full bg-gradient-to-r from-orange-700 to-orange-800 py-32 relative">
  <div className="max-w-7xl mx-auto grid grid-cols-2 items-center gap-10">

    {/* LEFT CONTENT */}
    <div className="text-white">
      <h2 className="text-6xl font-bold mb-6">
        About VTIMS
      </h2>

      <p className="text-lg text-blue-100 leading-relaxed mb-6">
        VTIMS là công ty công nghệ toàn cầu uy tín, biến những đổi mới sáng tạo thành giá trị lâu dài thông qua việc ứng dụng trí tuệ nhân tạo và các công nghệ tiên tiến.
      </p>

      <p className="text-lg text-blue-100 leading-relaxed mb-10">
        Là đối tác tận tâm trong hành trình chuyển đổi số của khách hàng, 
        với sự hiện diện mạnh mẽ tại châu Á và hơn 1,800 nhân sự chuyên môn, 
        chúng tôi giúp các doanh nghiệp tự tin vượt qua thời đại kỹ thuật số.
         Bằng cách tích hợp tư vấn ngành và các giải pháp tùy chỉnh, VTIMS mang lại tăng trưởng bền vững và năng lực chuẩn bị cho tương lai.
      </p>

      <button className="bg-orange-400 hover:bg-orange-500 text-white px-8 py-4 rounded-lg font-semibold flex items-center gap-3 transition">
        Read more →
      </button>
    </div>


    {/* RIGHT IMAGE */}
    <div className="flex justify-center ">
      <img 
        src={vtims_banner}
        alt="VTIMS Banner"
        className="w-[500px]
        
        rounded-3xl shadow-lg object-cover"
      />
    </div>
 



            {/* MISSION VISION */}
  <div className="absolute w-full  -bottom-20 left-0 px-6 -my-20">
    <div className="max-w-6xl mx-auto grid grid-cols-2 gap-10">

      {/* Mission */}
      <div className="bg-white p-10 rounded-2xl  cursor-pointer hover:bg-gradient-to-r from-orange-600 to-orange-800 transition-all duration-300 border-orange-300 hover:text-white
      flex items-center gap-8 shadow-lg border dark:bg-gray-900 dark:text-white">

        <img 
          src={m1}
          className="w-20 opacity-70 "
        />

        <div>
          <h3 className="text-2xl font-bold mb-2">
           🎯 Sứ mệnh (Mission)
          </h3>

          <p className='font-medium '>
           Chúng tôi không ngừng nỗ lực cung cấp các sản phẩm và giải pháp thông minh giúp doanh nghiệp đảm bảo an ninh, tối ưu vận hành, nâng cao hiệu quả và đạt được sự tăng trưởng bền vững.
          </p>
        </div>

      </div>


      {/* Vision */}
      <div className="bg-white p-10 rounded-2xl 
      flex items-center justify-between cursor-pointer hover:bg-gradient-to-r from-orange-600 to-orange-800 transition-all duration-300 border-orange-300 hover:text-white
      shadow-lg border dark:bg-gray-900 dark:text-white">

        <div>
          <h3 className="text-2xl font-bold mb-2">
           🌏 Tầm nhìn (Vision)
          </h3>

          <p className='font-medium '>
           Trở thành một công ty công nghệ toàn cầu cung cấp các giải pháp công nghệ tiên tiến, được tích hợp một cách liền mạch vào đời sống hằng ngày và xã hội.
          </p>
        </div>

        <img 
          src={m2}
          className="w-20 opacity-70"
        />

      </div>

    </div>
  </div>
  </div>
    </div>

       {/*  */}

   <div className='py-20'></div>
        

  <CoreValue/>
  <Team/>
  <CusLoop/>
  <TechStack/>


                <section className="py-24 bg-slate-50 dark:bg-gray-900/50" id="sdlc">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 dark:text-white">
            The VTims Lifecycle
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            From discovery to optimization, our process is designed for precision and speed.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-5 gap-8">
          {steps.map((step, index) => (
            <div key={step.id} className="relative group">
              {/* Icon Container */}
              <div className="w-16 h-16 bg-white dark:bg-gray-800 border-2 border-orange-600 cursor-pointer rounded-2xl flex items-center justify-center text-orange-600 mb-6 shadow-sm mx-auto group-hover:scale-110 transition-transform duration-300">
                {step.icon && <step.icon className="w-8 h-8" />}
              </div>

              {/* Text Content */}
              <div className="text-center">
                <h4 className="font-bold mb-2 dark:text-white">
                  {step.id}. {step.title}
                </h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {step.desc}
                </p>
              </div>

              {/* Connecting Line (chỉ hiện trên desktop và không hiện ở bước cuối) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[calc(50%+40px)] w-full h-px bg-gray-200 dark:bg-gray-700 -z-0">
                  {/* Có thể thêm hiệu ứng chạy tia sáng ở đây nếu muốn */}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>


     </div>
  )
}

export default About
