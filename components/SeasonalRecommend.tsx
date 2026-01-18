import React from 'react';
import { RECOMMENDED_PRODUCTS } from '../constants';

const SeasonalRecommend: React.FC = () => {
  return (
    <div className="pb-4">
      <div className="flex items-center justify-between px-6 pt-12 pb-4">
        <h2 className="text-[#0d1b12] dark:text-white text-xl font-bold tracking-tight font-mincho">
          季節のおすすめ
        </h2>
        <a className="text-sage text-xs font-semibold hover:text-sage/80 transition-colors" href="#shop">
          すべて見る
        </a>
      </div>
      
      <div className="flex overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-8">
        <div className="flex items-stretch px-6 gap-4">
          {RECOMMENDED_PRODUCTS.map((product) => (
            <div key={product.id} className="flex h-full flex-col gap-4 snap-start min-w-[260px] group cursor-pointer">
              <div 
                className="w-full bg-center bg-no-repeat aspect-[4/5] bg-cover rounded-xl shadow-sm transition-transform duration-500 ease-out group-hover:shadow-md"
                style={{ backgroundImage: `url("${product.image}")` }}
              >
              </div>
              <div>
                <p className="text-[#0d1b12] dark:text-white text-base font-bold font-mincho group-hover:text-sage transition-colors">
                  {product.name}
                </p>
                <p className="text-sage text-sm font-bold">
                  ¥{product.price.toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SeasonalRecommend;