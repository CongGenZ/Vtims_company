// import React, { useState } from "react";
// import logo from "../assets/logo-VTims-simple.png";
// import { FaSun ,FaMoon } from "react-icons/fa";
// import useTheme from "../hooks/useTheme";
// import { Button, Dropdown, Space } from 'antd';
// import { DownOutlined } from '@ant-design/icons';
// const Header = () => {

//   const [open,setOpen] = useState(false);
//   const {theme,toggleTheme} = useTheme();
//   const [language, setLanguage] = useState("Tiếng Việt");
//  const items = [
//     {
//       key: "1",
//       label: "English",
//       onClick: () => setLanguage("English")
//     },
//     {
//       key: "2",
//       label: "Tiếng Việt",
//       onClick: () => setLanguage("Tiếng Việt")
//     },
//     {
//       key: "3",
//       label: "日本語",
//       onClick: () => setLanguage("日本語")
//     }
//  ]
//   return (

//     <header className="sticky top-0 z-50 
//     bg-white dark:bg-gray-900
//     border-b 
//     shadow-sm 
//     transition-colors duration-300">

//       <div className="max-w-7xl mx-auto px-6
//       text-gray-800 dark:text-white">

//         <div className="flex justify-between items-center h-20">

//           {/* Logo */}
//           <div className="flex items-center gap-3 cursor-pointer  ">

//             <img
//               src={logo}
//               alt="logo"
//               className="w-14 h-14 object-contain border p-1 rounded"
//             />

//             <h1 className="text-2xl font-bold">
//               VTims
//             </h1>

//           </div>


//           {/* Desktop menu */}

//           <nav className="hidden md:flex items-center gap-8 cursor-pointer transition-colors duration-300">
//                                  {/* Home */}
//                                  <a className="
//                                  bg-orange-500
//                                  px-4
//                                   py-2
//                                  rounded-md
//                                     relative 
//                                     font-medium 
//                                     hover:text-white
//                                     transition-colors duration-300
                                    
//                                     after:content-['']
//                                     after:absolute
//                                     after:left-0
//                                     after:bottom-[-4px]
//                                     after:h-[2px]
//                                     after:w-0
//                                     after:bg-orange-500
//                                     after:transition-all
//                                     after:duration-300
                                    
//                                     hover:after:w-full
//                                     ">
//                            Home
//                            </a>
           
//                          <a className="
//                                     relative 
//                                     font-medium 
//                                     hover:text-orange-500 
//                                     transition-colors duration-300
                                    
//                                     after:content-['']
//                                     after:absolute
//                                     after:left-0
//                                     after:bottom-[-4px]
//                                     after:h-[2px]
//                                     after:w-0
//                                     after:bg-orange-500
//                                     after:transition-all
//                                     after:duration-300
                                    
//                                     hover:after:w-full
//                                     ">
//                            Về Vtims <DownOutlined className="text-sm"/>
//                            </a>
                           

//             {/* <a className="hover:text-orange-500 transition font-medium">
//               Leadership
//             </a> */}
//                         <a className="
//                               relative 
//                               font-medium 
//                               hover:text-orange-500 
//                               transition-colors duration-300
                              
//                               after:content-['']
//                               after:absolute
//                               after:left-0
//                               after:bottom-[-4px]
//                               after:h-[2px]
//                               after:w-0
//                               after:bg-orange-500
//                               after:transition-all
//                               after:duration-300
                              
//                               hover:after:w-full
//                               ">
//                    Dịch vụ <DownOutlined className="text-sm"/>
//                   </a>

//             {/* <a className="hover:text-orange-500 transition font-medium">
//               Technology
//             </a> */}
//                             <a className="
//                               relative 
//                               font-medium 
//                               hover:text-orange-500 
//                               transition-colors duration-300
                              
//                               after:content-['']
//                               after:absolute
//                               after:left-0
//                               after:bottom-[-4px]
//                               after:h-[2px]
//                               after:w-0
//                               after:bg-orange-500
//                               after:transition-all
//                               after:duration-300
                              
//                               hover:after:w-full
//                                                                  ">
//                             Sản phẩm <DownOutlined className="text-sm"/>
//                            </a>
// {/* 
//             <a className="hover:text-orange-500 transition font-medium">
//               SDLC
//             </a> */}
//                               <a className="
//                                 relative 
//                                 font-medium 
//                                 hover:text-orange-500 
//                                 transition-colors duration-300
                                
//                                 after:content-['']
//                                 after:absolute
//                                 after:left-0
//                                 after:bottom-[-4px]
//                                 after:h-[2px]
//                                 after:w-0
//                                 after:bg-orange-500
//                                 after:transition-all
//                                 after:duration-300
                                
//                                 hover:after:w-full
//                                 ">
//                                  Ngành<DownOutlined className="text-sm"/>
//                                </a>

//                                <a className="
//                                     relative 
//                                     font-medium 
//                                     hover:text-orange-500 
//                                     transition-colors duration-300
                                    
//                                     after:content-['']
//                                     after:absolute
//                                     after:left-0
//                                     after:bottom-[-4px]
//                                     after:h-[2px]
//                                     after:w-0
//                                     after:bg-orange-500
//                                     after:transition-all
//                                     after:duration-300
                                    
//                                     hover:after:w-full
//                                     ">
//                            Khám phá <DownOutlined className="text-sm"/>
//                            </a>
//                            <a className="
//                                     relative 
//                                     font-medium 
//                                     hover:text-orange-500 
//                                     transition-colors duration-300
                                    
//                                     after:content-['']
//                                     after:absolute
//                                     after:left-0
//                                     after:bottom-[-4px]
//                                     after:h-[2px]
//                                     after:w-0
//                                     after:bg-orange-500
//                                     after:transition-all
//                                     after:duration-300
                                    
//                                     hover:after:w-full
//                                     ">
//                            Tuyển dụng
//                            </a>
//                            <a className="
//                                     relative 
//                                     font-medium 
//                                     hover:text-orange-500 
//                                     transition-colors duration-300
                                    
//                                     after:content-['']
//                                     after:absolute
//                                     after:left-0
//                                     after:bottom-[-4px]
//                                     after:h-[2px]
//                                     after:w-0
//                                     after:bg-orange-500
//                                     after:transition-all
//                                     after:duration-300
                                    
//                                     hover:after:w-full
//                                     ">
//                            Liên hệ
//                            </a>


//             <button className="bg-orange-500 text-white px-6 py-3 rounded-full font-medium hover:bg-orange-600 transition">

//               Contact Us

//             </button>

                
//             {/* Theme button */}

//             <button
//               onClick={toggleTheme}
//               className="p-2 rounded-full text-xl 
//               hover:bg-gray-200 
//               dark:hover:bg-gray-700
//               transition"
//             >

//               {theme === "dark"
//               ? <FaMoon className="text-white"/>
//               : <FaSun className="text-yellow-400"/>
//               }

//             </button>
              
//           </nav>

//           <div >
//             <Dropdown menu={{ items }} className="ml-auto">
//                        <a onClick={(e) => e.preventDefault()}>
//                          <Space>
//                            {language}                                                             
//                            <DownOutlined />
//                          </Space>
//                        </a>
//                 </Dropdown>
//           </div>
         
         
         
         
//           {/* Mobile button */}

//           <button
//             className="md:hidden text-2xl"
//             onClick={()=>setOpen(!open)}
//           >

//             ☰

//           </button>

//         </div>

//       </div>


//       {/* Mobile menu */}

//       {open && (

//         <div className="md:hidden 
//         bg-white dark:bg-gray-900 
//         border-t">

//           <div className="flex flex-col p-6 gap-5 
//           text-gray-700 dark:text-gray-200">

//             <a className="
//                                 relative 
//                                 font-medium 
//                                 hover:text-orange-500 
//                                 transition-colors duration-300
                                
//                                 after:content-['']
//                                 after:absolute
//                                 after:left-0
//                                 after:bottom-[-4px]
//                                 after:h-[2px]
//                                 after:w-0
//                                 after:bg-orange-500
//                                 after:transition-all
//                                 after:duration-300
//                                 cursor-pointer
//                                 hover:after:w-1/6
//                                 ">About Us</a>

//             <a className="
//                                 relative 
//                                 font-medium 
//                                 hover:text-orange-500 
//                                 transition-colors duration-300
                                
//                                 after:content-['']
//                                 after:absolute
//                                 after:left-0
//                                 after:bottom-[-4px]
//                                 after:h-[2px]
//                                 after:w-0
//                                 after:bg-orange-500
//                                 after:transition-all
//                                 after:duration-300
//                                 cursor-pointer
//                                 hover:after:w-1/5
//                                 ">Leadership</a>

//             <a className="
//                                 relative 
//                                 font-medium 
//                                 hover:text-orange-500 
//                                 transition-colors duration-300
                                
//                                 after:content-['']
//                                 after:absolute
//                                 after:left-0
//                                 after:bottom-[-4px]
//                                 after:h-[2px]
//                                 after:w-0
//                                 after:bg-orange-500
//                                 after:transition-all
//                                 after:duration-300
//                                 cursor-pointer
//                                 hover:after:w-1/5
//                                 ">Technology</a>

//             <a className="
//                                 relative 
//                                 font-medium 
//                                 hover:text-orange-500 
//                                 transition-colors duration-300
                                
//                                 after:content-['']
//                                 after:absolute
//                                 after:left-0
//                                 after:bottom-[-4px]
//                                 after:h-[2px]
//                                 after:w-0
//                                 after:bg-orange-500
//                                 after:transition-all
//                                 after:duration-300
//                                 cursor-pointer
//                                 hover:after:w-10
//                                 ">SDLC</a>

//             <button className="bg-orange-500 text-white py-3 rounded-full">
//               Contact Us
//             </button>

//             <button
//               onClick={toggleTheme}
//               className="text-left text-xl"
//             >

//               {theme === "light"
//               ? <FaMoon/>
//               : <FaSun className="text-yellow-400"/>
//               }

//             </button>

//           </div>

//         </div>

//       )}

//     </header>

//   );

// };

// export default Header;

import React, { useState } from "react";
import logo from "../assets/logo-VTims-simple.png";
import { FaSun, FaMoon } from "react-icons/fa";
import useTheme from "../hooks/useTheme";
import { Dropdown, Space } from 'antd';
import { DownOutlined } from '@ant-design/icons';
import { Link } from "react-router-dom";
const NavItem = ({ label, hasDropdown = false, active = false }) => (
  <a className={`relative font-medium transition-colors duration-300 flex items-center gap-2 cursor-pointer
      ${active ? 'bg-orange-500 text-white px-4 py-2 rounded-md' : 'hover:text-orange-500 dark:text-white'}
      ${!active && "after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:h-[2px] after:w-0 after:bg-orange-500 after:transition-all after:duration-300 hover:after:w-full"}
    `}>
    {label} {hasDropdown && <DownOutlined className="text-[10px]" />}
  </a>
);

const Header = () => {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const [language, setLanguage] = useState("Tiếng Việt");

  const items = [
    { key: "1", label: "English", onClick: () => setLanguage("English") },
    { key: "2", label: "Tiếng Việt", onClick: () => setLanguage("Tiếng Việt") },
    { key: "3", label: "日本語", onClick: () => setLanguage("日本語") }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-gray-900 border-b shadow-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-20">
          
          {/* 1. Logo Section */}
          <div className="flex items-center gap-3 cursor-pointer flex-shrink-0">
            <img src={logo} alt="logo" className="w-12 h-12 object-contain border p-1 rounded" />
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">VTims</h1>
          </div>

          {/* 2. Desktop Menu & Actions */}
          <div className="hidden md:flex items-center gap-x-6">
            <nav className="flex items-center gap-x-5">
             
              <Link to="">
                <NavItem label="Home" active />
              </Link>
            
               <Link to="/ve-chung-toi">
                  <NavItem label="Về Vtims" hasDropdown />
              </Link>
              
              <NavItem label="Dịch vụ" hasDropdown />
              <NavItem label="Sản phẩm" hasDropdown />
              <NavItem label="Ngành" hasDropdown />
              <NavItem label="Khám phá" hasDropdown />
              <NavItem label="Tuyển dụng" />

              <Link to="/lien-he">
                <NavItem label="Liên hệ" />
              </Link>
              
            </nav>

            <div className="flex items-center gap-4 border-l pl-6 dark:border-gray-700">
              {/* Theme Toggle */}
              <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition text-xl">
                {theme === "dark" ? <FaMoon className="text-white" /> : <FaSun className="text-yellow-400" />}
              </button>

              {/* Language Dropdown */}
              <Dropdown menu={{ items }} trigger={['click']}>
                <a className="cursor-pointer text-gray-700 dark:text-white hover:text-orange-500 transition whitespace-nowrap">
                  <Space size="small">
                    {language}
                    <DownOutlined className="text-xs" />
                  </Space>
                </a>
              </Dropdown>

              {/* Action Button */}
              {/* <button className="bg-orange-500 text-white px-5 py-2.5 rounded-full font-medium hover:bg-orange-600 transition whitespace-nowrap shadow-md shadow-orange-200 dark:shadow-none">
                Contact Us
              </button> */}
            </div>
          </div>

          {/* 3. Mobile Toggle */}
          <button className="md:hidden text-2xl dark:text-white" onClick={() => setOpen(!open)}>
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu (Giữ nguyên hoặc tối ưu thêm nếu cần) */}
      {open && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t py-4 px-6 space-y-4">
           {/* Map qua các link của bạn ở đây */}
           {/* <a className="block font-medium py-2">Home</a> */}
           <Link to="">
                <NavItem label="Home" active />
              </Link>
              <Link to="/ve-chung-toi">
                  <NavItem label="Về Vtims" hasDropdown />
              </Link>
              <NavItem label="Dịch vụ"  />
              <NavItem label="Sản phẩm"  />
              <NavItem label="Ngành"  />
              <NavItem label="Khám phá"  />
              <NavItem label="Tuyển dụng" />
               <Link to="/lien-he">
                <NavItem label="Liên hệ" />
              </Link>
              <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition text-xl">
                {theme === "dark" ? <FaMoon className="text-white" /> : <FaSun className="text-yellow-400" />}
              </button>
           
        </div>
      )}
    </header>
  );
};

export default Header;