import React from 'react'
import logo from "../assets/logo-VTims-simple.png"
import MailIcon from '@mui/icons-material/Mail';
import LanguageIcon from '@mui/icons-material/Language';



const Footer = () => {
  
   return (
    <footer className="bg-white dark:bg-gray-950 pt-16 pb-8 border-t border-gray-100 dark:border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          
          {/* Left */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ width: "3rem", height: "3rem" }}
              >
                <img
                  src={logo}
                  alt="VTims Logo"
                  className="w-6 h-6"
                  style={{ width: "3rem", height: "3rem" }}
                />
              </div>
              <span className="text-2xl font-display font-bold">VTims</span>
            </div>

            <p className="text-slate-500 dark:text-slate-400 max-w-sm mb-6">
              Driving business velocity through mindful technology and
              synergetic innovation.
            </p>

            <div className="flex gap-4">
              <a
                className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-primary  transition-all"
                href="#"
              >
                <LanguageIcon />
              </a>

              <a
                className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-primary  transition-all"
                href="#"
              >
                <MailIcon />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h5 className="font-bold mb-6">Explore</h5>
            <ul className="space-y-4 text-slate-500 dark:text-slate-400">
              <li>
                <a className="hover:text-primary" href="#about">
                  About Us
                </a>
              </li>
              <li>
                <a className="hover:text-primary" href="#tech">
                  Tech Stack
                </a>
              </li>
              <li>
                <a className="hover:text-primary" href="#sdlc">
                  Our Process
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h5 className="font-bold mb-6">Legal</h5>
            <ul className="space-y-4 text-slate-500 dark:text-slate-400">
              <li>
                <a className="hover:text-primary" href="#">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a className="hover:text-orange-500" href="#">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-100 dark:border-gray-900 pt-8 text-center text-sm text-slate-500">
          <p>© 2024 VTims Technology. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

  


export default Footer
