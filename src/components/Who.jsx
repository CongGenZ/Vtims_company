import React from 'react'

const Who = () => {
  return (
    <section className="py-24  dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="text-3xl font-display font-bold text-primary mb-12 text-orange-500">Ideal for Those Who</h2>
                    <div className="space-y-12 mb-12">
                        <div className="flex gap-4 group">
                            <div className="w-1 h-full bg-primary/20 group-hover:bg-primary transition-colors rounded-full">
                            </div>
                            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed py-1">
                                Have ideas for business or digital transformation (DX) but lack the development
                                capabilities to launch quickly.
                            </p>
                        </div>
                        <div className="flex gap-4 group">
                            <div className="w-1 h-full bg-primary/20 group-hover:bg-primary transition-colors rounded-full">
                            </div>
                            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed py-1">
                                Have business ideas but are unsure how to proceed with the project.
                            </p>
                        </div>
                        <div className="flex gap-4 group">
                            <div className="w-1 h-full bg-primary/20 group-hover:bg-primary transition-colors rounded-full">
                            </div>
                            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed py-1">
                                Want to drive DX for their business or product but lack the necessary talent or
                                expertise.
                            </p>
                        </div>
                    </div>
                    <button
                        className="bg-orange-500 text-white px-8 py-4 rounded-full font-bold hover:shadow-lg hover:shadow-primary/30 transition-all flex items-center gap-3">
                        {/* <span className="material-symbols-outlined">call</span> */}
                        <a className="hover:text-primary transition-colors" href="#contact">Contact Us</a>
                    </button>
                </div>
                <div>
                    <div className="rounded-3xl overflow-hidden shadow-2xl">
                        <img alt="Modern office team working" className="w-full h-[500px] object-cover"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGCMRmyPXoX16ZNpcmcM3g2Hf62fUBZGhtTNzNZA3MKqmMiWm5h-T9FgtuIeADG3dZ2IrqP3ptlS-jMpb96BbS8nnQOloieeX564FBGJjy0bcN4WSkUO_51aEKPwcqXpse6s8VLut4f_fOnENUzPPk_kCM9pYX2hcZo22sHJctr336fCJPwwRht3O0NlA_PRWZHk3FQGYxiKLecv9ZQtr_KHjOBhfNGVTgRDnoKPHRux18ZYH26iT6dp7sRDrg33yMiZoMADCwqqNt" />
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Who