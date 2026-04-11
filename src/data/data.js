import minh from "../assets/minh.jpg"   
import cong from "../assets/cong.jpg"
import nam from "../assets/nam.png"
import truong from "../assets/truong.png"
import minhthinh from "../assets/minhthinh.jpg"
import cty1 from "../assets/cty1.png"
import cty2 from "../assets/cty2.jpg"
import cty3 from "../assets/cty3.jpg"       
import cty4 from "../assets/cty4.jpg"
import cty5 from "../assets/cty5.jpg"
import cty6 from "../assets/cty6.jpg"
import ban_le from "../assets/ban_le.png"
import sx from "../assets/sx.png" 
import dv_internet from "../assets/dv_internet.png"
import gtvt from "../assets/gtvt.png"
import khu_vuc_cong from "../assets/khu_vuc_cong.png"
import nganhang_taichinh from "../assets/nganhang_taichinh.png"
import suc_khoe from "../assets/suc_khoe.png"
import tien_ich from "../assets/tien_ich.png"
import { Search, PenTool, Code, Rocket, Gauge } from 'lucide-react';
export const members = [
    {   id: 1,
        name: "Minh Nguyễn",
        position: "CEO",
        image: minh
    },
    {   id: 2,
        
        name: "Vy Tuấn Dương",
        position: "COO",
        image: "https://randomuser.me/api/ports/2"
    },
    {   id: 3,
        name: "Công Nguyễn",
        position: "Member of Board",
        image: cong
    },
    {   id: 4,
        name: "Nhật Minh",
        position: "Tech Lead",
        image: minhthinh
    },
    {   id: 5,
        name: "Viết Nam",
        position: "Product Owner",
        image: nam
    },
    {
        id: 6,
        name: "Văn Trường",
        position: "Project Manager",
        image: truong
    },
    {     id: 7,
        name: "Đình Hiển",
        position: "Member of Board",
        image: "https://randomuser.me/api/ports/7"
    }
]

  export const techStack = {
     frontend: [
                { name: 'React', level: 'Expert', desc: 'Building dynamic and responsive user interfaces with React, Redux, and React Router.', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
                { name: 'Vue.js', level: 'Advanced', desc: 'Creating lightweight and progressive web interfaces with the Vue.js ecosystem.', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg' },
                { name: 'Next.js', level: 'Expert', desc: 'Building optimized React applications with server-side rendering and static site generation.', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
                { name: 'Angular', level: 'Expert', desc: 'Developing enterprise-grade applications with Angular framework and TypeScript.', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg' },
                { name: 'Tailwind CSS', level: 'Expert', desc: 'Utility-first CSS framework for rapid styling and consistent layouts.', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original-wordmark.svg' }
            ],
            backend: [
                { name: 'Node.js', level: 'Expert', desc: 'Building scalable backend systems and REST/GraphQL APIs with Node.js, Express, and NestJS.', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
                { name: 'Python', level: 'Expert', desc: 'Developing backend services, automation, and data processing with Django, FastAPI, and Flask.', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
                { name: '.NET', level: 'Expert', desc: 'Building enterprise solutions with .NET 8, C#, ASP.NET Core, and Blazor.', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg' },
                { name: 'NestJS', level: 'Advanced', desc: 'Progressive Node.js framework for building efficient and scalable server-side applications.', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-plain.svg' }
            ],
            database: [
                { name: 'PostgreSQL', level: 'Expert', desc: 'Powerful open-source relational database with ACID compliance, scalability, and advanced features.', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
                { name: 'MongoDB', level: 'Expert', desc: 'Flexible NoSQL document database, ideal for real-time applications and handling unstructured data.', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
                { name: 'MS SQL Server', level: 'Expert', desc: 'Robust enterprise-grade relational database with high performance, security, and scalability.', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg' },
                { name: 'MySQL', level: 'Advanced', desc: 'Popular open-source relational database known for reliability, performance, and ease of use.', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
                { name: 'Redis', level: 'Expert', desc: 'Ultra-fast in-memory data store used for caching, session management, and real-time analytics.', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg' }
            ],
            cloud: [
                { name: 'Azure', level: 'Expert', desc: 'Comprehensive cloud platform offering scalable infrastructure, AI, DevOps, and hybrid solutions.', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg' },
                { name: 'Docker', level: 'Expert', desc: 'Containerization platform ensuring consistent environments from development to production.', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
                { name: 'Kubernetes', level: 'Advanced', desc: 'Open-source orchestration system for automating deployment, scaling, and management of containerized applications.', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
                { name: 'AWS', level: 'Advanced', desc: 'Leading cloud provider with extensive global infrastructure and wide range of services.', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg' }
            ]
}

export const services =[
    [
    "Phát triển phần mềm",
    "Đổi mới hệ thống",
    "Bảo trì, Giám sát hệ thống",
    "Quản trị vận hành IT"
  ],
  [
    "AI/Gen AI",
    "Điện toán đám mây",
    "IoT-Phần mềm nhúng",
    "SAP"
  ],
  [
    "Tự động hóa doanh nghiệp",
    "Bảo mật hệ thống",
    "Thương mại điện tử"
  ]
]

export const dataimage = [
    {   id: 1,
        cty:cty1
    },
    {   id: 2,
        cty:cty2
    },
    {   id: 3,
        cty:cty3
    },
    {   id: 4,
        cty:cty4
    },      
    {   id: 5,
        cty:cty5
    },
    {   id: 6,
        cty:cty6
    }
]             


export const solutions = [
    {
        title:"Sản xuất",
        icon: sx
    },
    {
        title:"Bán lẻ",
        icon: ban_le
    },
    {
        title:"Dịch vụ",
        icon: dv_internet
    },
    {
        title:"Giao thông vận tải", 
        icon: gtvt
    },
    {   
        title:"Khu vực công",
        icon: khu_vuc_cong  
    },
    {
        title:"Ngân hàng & Tài chính",
        icon: nganhang_taichinh 
    },
    {
        title:"Sức khỏe",
        icon: suc_khoe
    },
    {
        title:"Tiện ích",
        icon: tien_ich
    }

]

 export const steps = [
    {
      id: 1,
      title: 'Discover',
      desc: 'Understanding requirements and business goals.',
      icon:Search
    },
    {
      id: 2,
      title: 'Define',
      desc: 'Architecture design and technical scoping.',
      icon: PenTool
    },
    {
      id: 3,
      title: 'Design & Build',
      desc: 'High-velocity development using Agile.',
      icon: Code
    },
    {
      id: 4,
      title: 'Test & Deploy',
      desc: 'Rigorous QA and automated CI/CD.',
      icon:Rocket
    },
    {
      id: 5,
      title: 'Operate & Optimize',
      desc: 'Continuous monitoring and scaling.',
      icon: Gauge
    },
  ];

