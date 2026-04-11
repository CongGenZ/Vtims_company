import React from 'react'
const Section = () => {
  return (
        <section className="relative py-20 lg:py-32 overflow-hidden dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto">
                <h1 className="text-5xl lg:text-7xl font-display font-bold leading-tight mb-6 dark:text-white">
                    Engineering <span className="text-orange-500">Velocity</span> for Modern Enterprises
                </h1>
                <p className="text-lg text-slate-600 dark:text-slate-400 mb-10">
                    We combine innovation with mindfulness to deliver tailored system solutions that scale your business
                    to new heights.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                    <a className="  bg-orange-500 px-8 text-white py-4 rounded-full font-bold hover:shadow-lg hover:shadow-primary/30 transition-all"
                        href="#tech">Explore Tech Stack</a>
                    <a className="dark:text-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-8 py-4 rounded-full font-bold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
                        href="#about">Our Story</a>
                </div>
            </div>
        </div>
        <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-10 dark:opacity-20 pointer-events-none">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-[120px]"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-300 rounded-full blur-[120px]"></div>
        </div>
    </section>
  )
}

export default Section
