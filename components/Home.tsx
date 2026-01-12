
import React, { useState, useEffect } from 'react';
import { GALLERY_DATA } from '../constants';
import { Enterprise, GalleryItem } from '../types';
import { enterpriseAPI } from '../services/api';
import { ArrowRight, Box, Shield, Zap, Loader2 } from 'lucide-react';
import ImageWithPlaceholder from './ImageWithPlaceholder';

interface HomeProps {
  onEnterpriseSelect: (e: Enterprise) => void;
  onExploreClick: () => void;
}

const GalleryCard: React.FC<{ item: GalleryItem; className?: string }> = ({ item, className }) => (
  <div className={`relative group overflow-hidden rounded-2xl bg-slate-200 ${className}`}>
    <ImageWithPlaceholder
      src={item.url}
      placeholder={item.placeholder}
      alt={item.title}
      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
      containerClassName="h-full w-full"
    />
    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 text-white pointer-events-none">
      <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-1">{item.category}</span>
      <h4 className="text-lg font-bold">{item.title}</h4>
    </div>
  </div>
);

const Home: React.FC<HomeProps> = ({ onEnterpriseSelect, onExploreClick }) => {
  const [enterprises, setEnterprises] = useState<Enterprise[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEnterprises = async () => {
      setLoading(true);
      const result = await enterpriseAPI.getList();
      if (result.success && result.data) {
        // Only show top 4 enterprises on home page
        const data = result.data as Enterprise[];
        setEnterprises(data.slice(0, 4));
      }
      setLoading(false);
    };
    fetchEnterprises();
  }, []);

  const handleExploreClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onExploreClick) {
      onExploreClick();
    } else {
      window.location.hash = 'enterprises-list';
    }
  };

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-slate-900">
          <ImageWithPlaceholder
            src="image_1.jpg"
            alt="Exhibition Hall"
            className="w-full h-full object-cover opacity-50"
            containerClassName="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
            虹桥长三角<br /><span className="text-blue-400">低空经济展贸中心</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl mx-auto font-light">
            开启低空飞行新纪元，汇聚全球顶尖eVTOL及工业级无人机企业，展示未来三维立体交通蓝图。
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={handleExploreClick}
              className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-all flex items-center group cursor-pointer"
            >
              探索展厅 <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-3 bg-white/10 text-white font-semibold rounded-full hover:bg-white/20 backdrop-blur-md transition-all">
              查看视频介绍
            </button>
          </div>
        </div>
      </section>

      {/* Hall Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">关于本展厅</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto rounded-full mb-6"></div>
            <p className="text-slate-600 max-w-2xl mx-auto">
              展厅坐落于虹桥核心区，展示面积超过5000平方米，通过实机展示、全息投影与数字孪生技术，为参观者打造沉浸式的低空经济体验。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-slate-50 hover:shadow-lg transition-shadow border border-slate-100">
              <Zap className="w-10 h-10 text-blue-600 mb-6" />
              <h3 className="text-xl font-bold mb-3">技术前沿</h3>
              <p className="text-slate-600">展示最新的垂直起降技术、分布式电推进系统及自研飞控算法。</p>
            </div>
            <div className="p-8 rounded-2xl bg-slate-50 hover:shadow-lg transition-shadow border border-slate-100">
              <Shield className="w-10 h-10 text-blue-600 mb-6" />
              <h3 className="text-xl font-bold mb-3">安全可靠</h3>
              <p className="text-slate-600">所有入驻产品均经过严格适航测试，覆盖工业、物流与载人全维度场景。</p>
            </div>
            <div className="p-8 rounded-2xl bg-slate-50 hover:shadow-lg transition-shadow border border-slate-100">
              <Box className="w-10 h-10 text-blue-600 mb-6" />
              <h3 className="text-xl font-bold mb-3">场景赋能</h3>
              <p className="text-slate-600">打通“最后一公里”物资运送，提供高效率、低成本的空中物流解决方案。</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold tracking-tight">展厅瞬间</h2>
              <p className="text-slate-500 mt-2 text-lg">现场精彩瞬间与产品细节展示</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[700px]">
            {/* Left Image */}
            <div className="md:col-span-4 h-full">
              <GalleryCard item={GALLERY_DATA[0]} className="h-full" />
            </div>

            {/* Middle Image */}
            <div className="md:col-span-4 h-full">
              <GalleryCard item={GALLERY_DATA[1]} className="h-full" />
            </div>

            {/* Right Images Stacked */}
            <div className="md:col-span-4 flex flex-col gap-6 h-full">
              <div className="flex-[3]">
                <GalleryCard item={GALLERY_DATA[2]} className="h-full" />
              </div>
              <div className="flex-[2]">
                <GalleryCard item={GALLERY_DATA[3]} className="h-full" />
              </div>
            </div>
          </div>

          {/* Secondary Gallery Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 h-auto md:h-[300px]">
            <GalleryCard item={GALLERY_DATA[4]} className="h-full" />
            <GalleryCard item={GALLERY_DATA[5]} className="h-full" />
          </div>
        </div>
      </section>

      {/* Enterprises Grid */}
      <section id="enterprises" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">入驻明星企业</h2>
            <p className="text-slate-500">汇聚行业翘楚，共筑低空梦想</p>
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {enterprises.map((ent) => (
                <div
                  key={ent.id}
                  className="group relative h-96 rounded-3xl overflow-hidden cursor-pointer shadow-xl border border-slate-100"
                  onClick={() => {
                    window.location.hash = ent.id;
                    onEnterpriseSelect(ent);
                  }}
                >
                  <ImageWithPlaceholder
                    src={ent.bannerImage}
                    placeholder={ent.bannerPlaceholder}
                    alt={ent.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    containerClassName="w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-10 text-white w-full">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-md flex items-center justify-center rounded-xl mb-6 font-bold text-lg overflow-hidden border border-white/10">
                      {ent.logo}
                    </div>
                    <h3 className="text-3xl font-bold mb-2 tracking-tight">{ent.name}</h3>
                    <p className="text-slate-300 font-light mb-8 text-lg">{ent.slogan}</p>
                    <button className="flex items-center text-white/80 font-medium group-hover:text-blue-400 transition-colors">
                      查看企业空间 <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
