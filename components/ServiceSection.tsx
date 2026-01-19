import React from 'react';
import { SERVICES } from '../constants';

const ServiceSection: React.FC = () => {
  return (
    <div className="pb-20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-rose-100/30 rounded-full blur-3xl -translate-x-1/2"></div>

      <div className="px-6 pt-16 pb-10 relative z-10">
        <div className="max-w-screen-lg mx-auto">
          <span className="text-sage-600 dark:text-sage-400 font-bold tracking-[0.3em] text-xs uppercase block mb-4 font-spectral text-center">
            SERVICES
          </span>
          <h2 className="text-sage-900 dark:text-white text-3xl xs:text-4xl font-black tracking-tight font-playfair text-center mb-4">
            サービス内容
          </h2>
          <p className="text-base text-sage-700 dark:text-gray-400 font-spectral text-center max-w-2xl mx-auto">
            大切な節目を彩る、上質な花体験をご提案します。
          </p>
        </div>
      </div>

      <div className="px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-screen-lg mx-auto relative z-10">
        {SERVICES.map((service, index) => (
          <div key={service.id} className="relative h-72 rounded-2xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-scale-in" style={{ animationDelay: `${index * 0.15}s` }}>
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{
                backgroundImage: `linear-gradient(135deg, rgba(16, 34, 22, 0.85) 0%, rgba(76, 154, 102, 0.5) 50%, transparent 100%), url("${service.image}")`
              }}
            ></div>
            {/* Decorative corner accent */}
            <div className="absolute top-6 right-6 w-16 h-16 border-t-2 border-r-2 border-white/40 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:translate-x-2 group-hover:-translate-y-2"></div>

            <div className="relative h-full flex flex-col justify-end p-8 text-white">
              <div className="transform transition-transform duration-500 group-hover:-translate-y-2">
                <h4 className="text-3xl font-black font-playfair drop-shadow-lg mb-2">{service.title}</h4>
                <p className="text-xs font-semibold opacity-90 tracking-[0.15em] uppercase font-spectral mb-6">
                  {service.subtitle}
                </p>
                <button className="w-fit px-7 py-3 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold tracking-wider border-2 border-white/50 hover:bg-white hover:text-sage-800 transition-all duration-300 font-spectral group-hover:scale-105">
                  詳細を見る
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceSection;