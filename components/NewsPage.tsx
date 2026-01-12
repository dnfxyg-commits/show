
import React from 'react';
import { NEWS_DATA } from '../constants';
import { Calendar, Tag, ArrowRight } from 'lucide-react';
import ImageWithPlaceholder from './ImageWithPlaceholder';

const NewsPage: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500 bg-slate-50 min-h-screen">
      {/* Page Hero */}
      <section className="bg-slate-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-400 via-transparent to-transparent"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">行业动态</h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            追踪低空经济最前沿，掌握政策风向、企业动态与技术突破。
          </p>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {NEWS_DATA.map((news) => (
              <div 
                key={news.id} 
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 flex flex-col group cursor-pointer"
              >
                <div className="relative h-56 overflow-hidden">
                  <ImageWithPlaceholder 
                    src={news.image} 
                    alt={news.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    containerClassName="w-full h-full"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-blue-600/90 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                      {news.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-8 flex-grow flex flex-col">
                  <div className="flex items-center space-x-4 text-slate-400 text-xs mb-4">
                    <div className="flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {news.date}
                    </div>
                    <div className="flex items-center">
                      <Tag className="w-3 h-3 mr-1" />
                      {news.category}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
                    {news.title}
                  </h3>
                  
                  <p className="text-slate-500 text-sm line-clamp-3 mb-6 flex-grow leading-relaxed">
                    {news.summary}
                  </p>
                  
                  <div className="flex items-center text-blue-600 font-bold text-sm">
                    阅读全文 <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Placeholder */}
          <div className="mt-16 flex justify-center">
            <nav className="flex space-x-2">
              <button className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 text-white font-bold">1</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-slate-600 hover:bg-slate-100 transition-colors">2</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-slate-600 hover:bg-slate-100 transition-colors">3</button>
            </nav>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-slate-900 rounded-[2.5rem] p-12 text-white shadow-2xl shadow-blue-900/10">
            <h2 className="text-3xl font-bold mb-4">订阅行业快报</h2>
            <p className="text-slate-400 mb-8">
              每周五为您推送精选的低空经济深度报告与行业简报。
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="请输入您的邮箱地址" 
                className="flex-grow px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
              <button className="px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all">
                立即订阅
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NewsPage;
