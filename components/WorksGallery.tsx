import React from 'react';
import { WORKS } from '../constants';

const WorksGallery: React.FC = () => {
    return (
        <div className="py-20 bg-background-light dark:bg-background-dark relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-sage-100/20 dark:bg-sage-900/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-rose-100/20 dark:bg-rose-900/10 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3"></div>

            <div className="max-w-screen-xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <span className="text-sage-600 dark:text-sage-400 font-semibold tracking-[0.3em] text-xs uppercase block mb-3 font-spectral">
                        FLOWER ARRANGEMENT
                    </span>
                    <h2 className="text-3xl xs:text-4xl md:text-5xl font-bold tracking-tight font-playfair text-sage-900 dark:text-white mb-6">
                        KAZUHIRO TAKAMURA 作品
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-sage-300 to-rose-300 mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                    {WORKS.map((work, index) => (
                        <div key={work.id} className="group relative break-inside-avoid animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                            <div className="relative overflow-hidden rounded-2xl shadow-lg aspect-[3/4] cursor-pointer">
                                <div
                                    className="w-full h-full bg-center bg-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                    style={{ backgroundImage: `url("${work.image}")` }}
                                >
                                </div>
                                {/* Overlay */}
                                <div className="absolute inset-0 bg-sage-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-6 text-center backdrop-blur-[2px]">
                                    <div className="border border-white/60 p-1 w-full h-full flex items-center justify-center scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-700 delay-100">
                                        <div className="border border-white/30 w-full h-full flex flex-col items-center justify-center p-4">
                                            <h3 className="text-white text-2xl font-bold font-playfair mb-3 tracking-wide drop-shadow-md">
                                                {work.name}
                                            </h3>
                                            <div className="w-12 h-[1px] bg-white/80 mb-4"></div>
                                            {work.comment && (
                                                <p className="text-white/90 text-sm font-mincho leading-loose tracking-wider mb-4 max-w-[200px]">
                                                    {work.comment}
                                                </p>
                                            )}
                                            <span className="text-white/70 text-xs font-spectral tracking-widest uppercase mt-auto">View Detail</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Mobile/Tablet Text (Visible below image on small screens if desired, but overlay covers it. Let's keep it simple with just overlay or maybe a subtle caption below for better UX on mobile where hover is tricky? Let's stick to overlay styles for premium feel but maybe ensure it works on touch) */}
                            {/* Improving mobile verification: simple caption below on mobile could be good, but requested "atmosphere" suggests clean gallery. Let's stick to clean with hover/tap overlay. */}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default WorksGallery;
