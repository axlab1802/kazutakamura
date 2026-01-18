import React from 'react';
import { SERVICES } from '../constants';

const ServiceSection: React.FC = () => {
  return (
    <div className="pb-16">
      <div className="px-6 pt-10 pb-4">
        <h2 className="text-[#0d1b12] dark:text-white text-xl font-bold tracking-tight font-mincho">
          サービス内容
        </h2>
        <p className="text-xs text-gray-500 mt-1 font-sans">
          大切な節目を彩る、上質な花体験をご提案します。
        </p>
      </div>
      
      <div className="px-6 grid grid-cols-1 gap-4">
        {SERVICES.map((service) => (
          <div key={service.id} className="relative h-48 rounded-xl overflow-hidden group cursor-pointer shadow-sm hover:shadow-lg transition-all duration-300">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ 
                backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.6), transparent), url("${service.image}")` 
              }}
            ></div>
            <div className="relative h-full flex flex-col justify-center p-6 text-white">
              <h4 className="text-2xl font-bold font-mincho drop-shadow-sm">{service.title}</h4>
              <p className="text-[10px] font-medium opacity-80 mt-1 tracking-widest uppercase font-sans">
                {service.subtitle}
              </p>
              <button className="mt-4 w-fit px-5 py-2 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-bold tracking-wider border border-white/30 hover:bg-white/20 transition-colors">
                詳細を見る
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceSection;