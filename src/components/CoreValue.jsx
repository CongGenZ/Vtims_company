import React from 'react'

const CoreValue = () => {
  return (
    <section className="py-24 bg-white dark:bg-gray-900" id="about">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="text-3xl font-display font-bold mb-6 flex items-center gap-3 dark:text-white">
                        <span className="w-12 h-1 bg-orange-500 rounded-full"></span>
                        Our Mission &amp; Vision
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                        VTims started with a simple belief: that technology should be an accelerator, not a bottleneck.
                        We focus on mindful engineering—considering not just the code, but the long-term impact on your
                        business ecosystem.
                    </p>
                    <div className="grid sm:grid-cols-2 gap-6">
                        <div
                            className="p-6 bg-background-light dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
                            <span className="material-icons-outlined text-primary mb-3 text-3xl dark:text-white">rocket_launch</span>
                            <h3 className="font-bold text-xl mb-2 dark:text-white">Our Mission</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">To deliver high-velocity technical
                                excellence through innovation and transparency.</p>
                        </div>
                        <div
                            className="p-6 bg-background-light dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
                            <span className="material-icons-outlined text-primary mb-3 text-3xl dark:text-white">visibility</span>
                            <h3 className="font-bold text-xl mb-2 dark:text-white">Our Vision</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">To be the global standard for mindful
                                software partnership and digital transformation.</p>
                        </div>
                    </div>
                </div>
                <div>
                    <h3 className="text-2xl font-display font-bold mb-8 dark:text-white">Core Values (V.T.I.M.S)</h3>
                    <div className="space-y-4">
                        <div
                            className="group flex items-center gap-4 p-4 rounded-xl border border-transparent hover:border-orange-500 cursor-pointer hover:bg-orange-50 dark:hover:bg-orange-900/10 transition-all">
                            <div
                                className="w-12 h-12 bg-orange-500  text-white rounded-lg flex items-center justify-center font-bold text-xl">
                                V</div>
                            <div>
                                <h4 className="font-bold dark:text-white">Velocity</h4>
                                <p className="text-sm text-slate-500">Fast delivery without compromising quality.</p>
                            </div>
                        </div>
                        <div
                            className="group flex items-center gap-4 p-4 rounded-xl border border-transparent hover:border-orange-500 cursor-pointer hover:bg-orange-50 dark:hover:bg-orange-900/10 transition-all">
                            <div
                                className="w-12 h-12 bg-orange-500  text-white rounded-lg flex items-center justify-center font-bold text-xl">
                                T</div>
                            <div>
                                <h4 className="font-bold dark:text-white">Technology</h4>
                                <p className="text-sm text-slate-500">Staying at the cutting edge of industry trends.</p>
                            </div>
                        </div>
                        <div
                            className="group flex items-center gap-4 p-4 rounded-xl border border-transparent hover:border-orange-500 cursor-pointer hover:bg-orange-50 dark:hover:bg-orange-900/10 transition-all">
                            <div
                                className="w-12 h-12 bg-orange-500  text-white rounded-lg flex items-center justify-center font-bold text-xl">
                                I</div>
                            <div>
                                <h4 className="font-bold dark:text-white">Innovation</h4>
                                <p className="text-sm text-slate-500">Creative solutions for complex challenges.</p>
                            </div>
                        </div>
                        <div
                            className="group flex items-center gap-4 p-4 rounded-xl border border-transparent hover:border-orange-500 cursor-pointer hover:bg-orange-50 dark:hover:bg-orange-900/10 transition-all">
                            <div
                                className="w-12 h-12 bg-orange-500  text-white rounded-lg flex items-center justify-center font-bold text-xl">
                                M</div>
                            <div>
                                <h4 className="font-bold dark:text-white">Mindful</h4>
                                <p className="text-sm text-slate-500">Conscious of client needs and team well-being.</p>
                            </div>
                        </div>
                        <div
                            className="group flex items-center gap-4 p-4 rounded-xl border border-transparent hover:border-orange-500 cursor-pointer hover:bg-orange-50 dark:hover:bg-orange-900/10 transition-all">
                            <div
                                className="w-12 h-12 bg-orange-500  text-white rounded-lg flex items-center justify-center font-bold text-xl">
                                S</div>
                            <div>
                                <h4 className="font-bold dark:text-white">Synergy</h4>
                                <p className="text-sm text-slate-500">Collaborative excellence across all departments.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default CoreValue
