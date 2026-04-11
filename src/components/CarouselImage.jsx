import React from 'react';
import { Carousel } from 'antd';
import hero_banner from '../assets/hero_banner.jpg'
import internet from '../assets/internet.jpg'
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           
import ai from '../assets/ai.jpg'
import media from '../assets/media.jpg'

//import tech5  from '../assets/tech5.jpg'



const contentStyle = {
  width: "100%",
  height: "500px",
  position: "relative",
  background: "#000",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
  // margin: 0,
  // height: '500px',
  // color: '#fff',
  // display: 'flex',          
  // width: '100%',
  // justifyContent: 'center', 
  // alignItems: 'center',
  
  // background: '#364d79',
  // overflow: 'hidden'
};
const imgStyle = {
  width: '100%',       // Bạn có thể chỉnh 30%, 50%, hoặc 300px tùy ý
  height: "600px",     // Giữ đúng tỷ lệ ảnh không bị móp
  objectFit: 'cover' // Hoặc 'cover' nếu bạn muốn ảnh phủ đầy khung mà không bị biến dạng,
};
// const textStyle = {
//   position: "absolute",
//   bottom: "60px",
//   left: "80px",
//   color: "white",
//   background: "rgba(0,0,0,0.4)",
//   padding: "20px",
//   borderRadius: "8px"
// };

 const imageTextStyle = [
  {
    id: 1,
    src:ai,
    title:"Thúc đẩy sự phát triển của công nghệ AI",
    description:"Công nghệ AI đang thay đổi cách chúng ta sống và làm việc. Hãy cùng khám phá những ứng dụng và tiềm năng của AI trong cuộc sống hàng ngày."
  },
  {
    id: 2,
    src:hero_banner,
    title:"Chuyển đổi số trong doanh nghiệp cho ngành sản suất & bán lẻ",
    description:"Giải pháp toàn diện ứng dụng AI, IoT, Big Data, Cloud Computing giúp doanh nghiệp sản xuất và bán lẻ tối ưu hóa quy trình, nâng cao hiệu suất và cải thiện trải nghiệm khách hàng."
  },
  {
    id: 3,
    src: internet,
    title:"Công nghệ 5G và tương lai kết nối",
    description:"5G đang mở ra một kỷ nguyên mới cho kết nối không dây, mang lại tốc độ nhanh hơn, độ trễ thấp hơn và khả năng kết nối hàng tỷ thiết bị. Hãy cùng tìm hiểu về tác động của 5G đối với cuộc sống và công việc của chúng ta."
  },
  {
    id: 4,
    src: media,
    title:"Công nghệ thông tin và truyền thông",
    description:"Khám phá những xu hướng mới trong lĩnh vực công nghệ thông tin và truyền thông, và cách chúng ảnh hưởng đến cuộc sống và công việc của chúng ta."
  }
 ]
const CarouselImage = () => {
  return (
    


    <Carousel autoplay autoplaySpeed={1500} dots={true} effect="fade">
      {imageTextStyle.map((item) => (

        <div key={item.id} style={contentStyle} className='relative'>

          <img src={item.src} alt={item.title} style={imgStyle} />
                 

                  {/* Text overlay */}
          <div className="
        absolute 
        top-1/2 
        left-1/2 
        -translate-x-1/2 
        -translate-y-1/2 
        text-center
        bg-black/40 
        backdrop-blur-sm
        p-8 
        rounded-xl
        max-w-3xl
      ">
            <h2 className="
          text-3xl 
          md:text-5xl 
          font-bold 
          text-white 
          mb-4
          leading-tight
        ">{item.title}</h2>
            <p className="
          text-gray-200
          text-lg
          md:text-xl
          leading-relaxed
        ">{item.description}</p>
          </div>

        </div>
      ))}
    </Carousel>
  )
}

export default CarouselImage
