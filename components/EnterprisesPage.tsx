
import React, { useState, useMemo, useEffect } from 'react';
import { Enterprise } from '../types';
import { enterpriseAPI } from '../services/api';
// Add missing Plane import
import { Search, ArrowRight, Building2, Filter, Plane, Loader2, AlertCircle } from 'lucide-react';
import ImageWithPlaceholder from './ImageWithPlaceholder';

interface EnterprisesPageProps {
  onEnterpriseSelect: (e: Enterprise) => void;
}

const EnterprisesPage: React.FC<EnterprisesPageProps> = ({ onEnterpriseSelect }) => {
  const [enterprises, setEnterprises] = useState<Enterprise[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('全部');

  const categories = ['全部', 'eVTOL', '物流无人机', '通航服务', '安防/技术'];

  useEffect(() => {
    const fetchEnterprises = async () => {
      setLoading(true);
      setError(null);
      const result = await enterpriseAPI.getList();
      if (result.success && result.data) {
        setEnterprises(result.data);
      } else {
        setError(result.error || '获取企业列表失败');
      }
      setLoading(false);
    };

    fetchEnterprises();
  }, []);

  const filteredEnterprises = useMemo(() => {
    return enterprises.filter(ent => {
      const matchesSearch = ent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ent.slogan.toLowerCase().includes(searchQuery.toLowerCase());

      // Basic heuristic for categorizing based on metadata since we didn't add an explicit category field
      const catMatches = selectedCategory === '全部' ||
        (selectedCategory === 'eVTOL' && (ent.name.includes('AutoFlight') || ent.slogan.includes('eVTOL'))) ||
        (selectedCategory === '物流无人机' && (ent.name.includes('牧羽') || ent.id === 'muyutianhang')) ||
        (selectedCategory === '通航服务' && ent.id === 'biansoar') ||
        (selectedCategory === '安防/技术' && ent.id === 'seabee');

      return matchesSearch && catMatches;
    });
  }, [enterprises, searchQuery, selectedCategory]);

  return (
    <div className="animate-in fade-in duration-500 bg-slate-50 min-h-screen">
      {/* Page Hero */}
      <section className="bg-slate-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500 via-transparent to-transparent"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">入驻企业名录</h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            汇聚低空经济全产业链领军企业，共同打造高效、安全、智能的未来空中交通生态。
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="sticky top-16 z-40 bg-white border-b border-slate-200 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="搜索企业名称或业务关键词..."
              className="w-full pl-10 pr-4 py-2 bg-slate-100 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
            <Filter className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === cat
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise List */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-24">
              <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
              <p className="text-slate-500 font-medium">正在加载企业名录...</p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center py-24 bg-red-50 rounded-3xl border border-red-100">
              <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">加载失败</h3>
              <p className="text-red-600">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-6 px-6 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition"
              >
                重试
              </button>
            </div>
          ) : filteredEnterprises.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEnterprises.map((ent) => (
                <div
                  key={ent.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 flex flex-col group h-full"
                >
                  <div className="relative h-48">
                    <ImageWithPlaceholder
                      src={ent.bannerImage}
                      alt={ent.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      containerClassName="w-full h-full"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl flex items-center shadow-sm">
                      <Building2 className="w-4 h-4 text-blue-600 mr-2" />
                      <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">{ent.logo}</span>
                    </div>
                  </div>

                  <div className="p-8 flex-grow flex flex-col">
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">{ent.name}</h3>
                    <p className="text-blue-600 font-medium text-sm mb-4">{ent.slogan}</p>
                    <p className="text-slate-500 text-sm line-clamp-3 mb-6 flex-grow">
                      {ent.background}
                    </p>

                    <button
                      onClick={() => onEnterpriseSelect(ent)}
                      className="w-full py-3 bg-slate-50 text-slate-900 font-bold rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all"
                    >
                      进入企业展厅 <ArrowRight className="ml-2 w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-slate-300">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-100 rounded-full mb-4">
                <Search className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">未找到匹配企业</h3>
              <p className="text-slate-500">试试其他搜索关键词或选择“全部”分类</p>
            </div>
          )}
        </div>
      </section>

      {/* Invitation Banner */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="bg-blue-600 rounded-[3rem] p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between text-white">
          <div className="relative z-10 mb-8 md:mb-0 max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">入驻虹桥低空经济展贸中心</h2>
            <p className="text-blue-100">
              与顶尖低空企业并肩而行，共享虹桥枢纽万亿级市场机遇。我们提供品牌展示、技术交流、适航咨询及融资对接全方位服务。
            </p>
          </div>
          <div className="relative z-10 shrink-0">
            <button
              onClick={() => window.location.hash = 'apply-to-join'}
              className="px-10 py-4 bg-white text-blue-600 font-bold rounded-full hover:bg-slate-100 transition-colors shadow-lg shadow-black/10 active:scale-95"
            >
              申请入驻展厅
            </button>
          </div>
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
            <Plane className="w-96 h-96 -rotate-12 translate-y-24 translate-x-12" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default EnterprisesPage;
