import React, { useState } from 'react';

const TechStack = () => {
  // 1. Khởi tạo State để quản lý Tab đang hoạt động
  const [activeTab, setActiveTab] = useState('frontend');

  // 2. Toàn bộ dữ liệu Tech Stack của bạn
  const techData = {
    frontend: [
      { name: 'React', level: 'Expert', desc: 'Building dynamic and responsive user interfaces with React, Redux, and React Router.', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'Vue.js', level: 'Advanced', desc: 'Creating lightweight and progressive web interfaces with the Vue.js ecosystem.', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg' },
      { name: 'Next.js', level: 'Expert', desc: 'Building optimized React applications with server-side rendering and static site generation.', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
      { name: 'Angular', level: 'Expert', desc: 'Developing enterprise-grade applications with Angular framework and TypeScript.', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg' },
      { name: 'Tailwind CSS', level: 'Expert', desc: 'Utility-first CSS framework for rapid styling and consistent layouts.', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' }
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
  };

  const tabs = [
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'database', label: 'Database' },
    { id: 'cloud', label: 'Cloud' }
  ];

  return (
    <section className="py-24  text-white min-h-screen font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-8 text-gray-800">Công Nghệ</h2>
          
          {/* Navigation Tabs */}
          <div className="inline-flex p-1.5 bg-white rounded-xl border-none shadow-lg">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-8 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-orange-500 text-white shadow-lg'
                    : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {techData[activeTab].map((item, index) => (
            <div 
              key={`${activeTab}-${index}`}
              className="p-8 rounded-xl border-none shadow-lg hover:border-gray-600 transition-all group cursor-pointer"
            >
              <div className="flex items-center gap-4 mb-4">
                {/* Icon Container */}
                <div className="w-12 h-12 flex items-center justify-center bg-[#1f2937] rounded-xl p-2.5">
                  <img 
                    src={item.icon} 
                    alt={item.name} 
                    className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all" 
                  />
                </div>
                
                {/* Name & Level */}
                <div>
                  <h4 className="text-xl font-bold text-white">{item.name}</h4>
                  <span className={`text-[10px] uppercase tracking-widest font-black px-2 py-0.5 rounded border ${
                    item.level === 'Expert' 
                      ? 'text-orange-500 border-orange-500/20 bg-orange-500/10' 
                      : 'text-blue-400 border-blue-400/20 bg-blue-400/10'
                  }`}>
                    {item.level}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TechStack;  