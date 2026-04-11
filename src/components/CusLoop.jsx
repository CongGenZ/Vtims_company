import React from 'react'
import { useState } from "react"

//import { FaHandshake } from 'react-icons/fa'
const CusLoop = () => {
    // quantify the active state of each node
    const [active,setActive] = useState(false)
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-4xl font-display font-bold mb-4 dark:text-white">Customer Partnership Loop</h2>
                <p className="text-slate-500 max-w-2xl mx-auto">Our relationship model ensures continuous value and growth
                    at every stage.</p>
            </div>
            <div className="relative max-w-4xl mx-auto h-[400px] flex items-center justify-center">
                <div
                    className="w-32 h-32 bg-orange-500 rounded-full flex items-center justify-center cursor-pointer text-white text-center p-4 z-20 shadow-2xl">
                    <span className="font-bold leading-tight dark:text-white">Shared Success</span>
                </div>


                <div className="absolute inset-0 flex items-center justify-center">
                    {/* khoi1  */}
                   <div  onMouseEnter={()=>setActive(true)}
                        onMouseLeave={()=>setActive(false)} className={`
                                 absolute 
                                 transform
                                 
                                 ${active ? "-translate-y-[5px]" : "-translate-y-[160px]"}
                                 
                                 bg-white dark:bg-gray-800 
                                 p-6 
                                 rounded-2xl 
                                 border-2 
                                 border-gray-200 dark:border-gray-700 
                                 w-44 
                                 text-center
                                 
                                 transition-all duration-700 ease-in-out
                                 
                                 hover:shadow-2xl
                                 ${active ? "border-orange-400 shadow-2xl scale-105" : ""}
                                 `}
                                 >
                                 
                                 <span className="material-symbols-outlined text-orange-500 mb-2 text-2xl">
                                 handshake
                                 </span>
                                 
                                 <h4 className="font-bold text-sm dark:text-white">
                                 Trust
                                 </h4>

                   </div>

                        {/* khoi 2 */}
                    <div
                        className="partnership-node absolute transform translate-x-[160px] -translate-y-[80px] bg-white dark:bg-gray-800 p-4 rounded-2xl border-2 border-gray-200 dark:border-gray-700 w-44 text-center">
                      <span className="material-symbols-outlined text-orange-500 mb-1">
construction
</span>
                        <h4 className="font-bold text-sm dark:text-white">Co-building</h4>
                    </div>




                    <div
                        className="partnership-node absolute translate-x-[160px] translate-y-[80px] bg-white dark:bg-gray-800 p-4 rounded-2xl border-2 border-gray-200 dark:border-gray-700 w-44 text-center">
                        <span className="material-symbols-outlined text-orange-500 mb-1">settings_suggest</span>
                        <h4 className="font-bold text-sm dark:text-white">Efficient Operation</h4>
                    </div>
                    <div
                        className="partnership-node absolute translate-y-[160px] bg-white dark:bg-gray-800 p-4 rounded-2xl border-2 border-gray-200 dark:border-gray-700 w-44 text-center">
                        <span className="material-symbols-outlined text-orange-500 mb-1">trending_up</span>
                        <h4 className="font-bold text-sm dark:text-white">Value Creation</h4>
                    </div>
                    <div
                        className="partnership-node absolute -translate-x-[160px] translate-y-[80px] bg-white dark:bg-gray-800 p-4 rounded-2xl border-2 border-gray-200 dark:border-gray-700 w-44 text-center">
                        <span className="material-symbols-outlined text-orange-500 mb-1">rocket</span>
                        <h4 className="font-bold text-sm dark:text-white">Growth</h4>
                    </div>
                    <div
                        className="partnership-node absolute -translate-x-[160px] -translate-y-[80px] bg-white dark:bg-gray-800 p-4 rounded-2xl border-2 border-gray-200 dark:border-gray-700 w-44 text-center">
                        <span className="material-symbols-outlined text-orange-500 mb-1">verified_user</span>
                        <h4 className="font-bold text-sm dark:text-white">Sustained Confidence</h4>
                    </div>
                </div>
                <svg className="absolute inset-0 w-full h-full -z-10 opacity-20" viewBox="0 0 400 400">
                    <circle cx="200" cy="200" fill="none" r="160" stroke="#FF6A00" stroke-dasharray="10 10"
                        stroke-width="2"></circle>
                </svg>
            </div>
        </div>
    </section>
  )
}

export default CusLoop
