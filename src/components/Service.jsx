import React from 'react'
import it1 from '../assets/it1.jpg'
const Service = () => {
  return (
   <section className="py-24 bg-white dark:bg-gray-900" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-display font-bold mb-16 dark:text-white"><span className="text-orange-500">Services</span> with which we
                can provide you.</h2>
            <div className="grid lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-5 flex justify-center">
                    <div className="relative w-full max-w-md">
                        <img alt="3D Character with laptop" className="w-full h-auto drop-shadow-2xl"
                            src={it1} />
                    </div>
                </div>
                <div className="lg:col-span-7">
                    <div className="grid sm:grid-cols-2 gap-10">
                        <div className="space-y-4">
                            <div className="flex justify-between items-start">
                                <h3 className="font-bold text-xl leading-tight dark:text-white">Web, Mobile Application Development</h3>
                                {/* <span className="material-symbols-outlined text-gray-900 dark:text-white">east</span> */}
                            </div>
                            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                                Our team consists of experts in developing outstanding web and mobile applications. We
                                turn your innovative ideas into reality, ensuring high performance, scalability, and
                                user satisfaction.
                            </p>
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between items-start">
                                <h3 className="font-bold text-xl leading-tight dark:text-white">Digital Transformation Support</h3>
                                {/* <span className="material-symbols-outlined text-gray-900 dark:text-white">east</span> */}
                            </div>
                            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                                We help businesses transition into the digital age by streamlining processes,
                                integrating cutting-edge technologies, and enhancing operational efficiency to unlock
                                new opportunities.
                            </p>
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between items-start">
                                <h3 className="font-bold text-xl leading-tight dark:text-white">Business System Development</h3>
                                {/* <span className="material-symbols-outlined text-gray-900 dark:text-white">east</span> */}
                            </div>
                            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                                Tailored solutions that meet your specific business needs. From concept to deployment,
                                we build scalable, high-performance applications designed to drive growth.
                            </p>
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between items-start">
                                <h3 className="font-bold text-xl leading-tight dark:text-white">Secure &amp; Intelligent Solutions</h3>
                                 {/* <span className="material-symbols-outlined text-gray-900 dark:text-white">east</span>  */}
                            </div>
                            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                                We provide secure and intelligent solutions leveraging AI, IoT, and smart technologies
                                to enhance safety, optimize operations, and deliver real-time insights for businesses
                                and organizations.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Service
