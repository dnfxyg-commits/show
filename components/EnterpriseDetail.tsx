
import React, { useState, useEffect } from 'react';
import { Enterprise } from '../types';
import { enterpriseAPI } from '../services/api';
import { MapPin, CheckCircle, Info, ChevronRight, Activity, Loader2, AlertCircle } from 'lucide-react';
import ImageWithPlaceholder from './ImageWithPlaceholder';

interface EnterpriseDetailProps {
  enterpriseId: string;
  initialData?: Enterprise | null;
}

const EnterpriseDetail: React.FC<EnterpriseDetailProps> = ({ enterpriseId, initialData }) => {
  const [enterprise, setEnterprise] = useState<Enterprise | null>(initialData || null);
  const [loading, setLoading] = useState(!initialData);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDetail = async () => {
      if (initialData && initialData.id === enterpriseId) return;

      setLoading(true);
      const result = await enterpriseAPI.getDetail(enterpriseId);
      if (result.success && result.data) {
        setEnterprise(result.data);
      } else {
        setError(result.error || '获取企业详情失败');
      }
      setLoading(false);
    };

    fetchDetail();
  }, [enterpriseId, initialData]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
        <p className="text-slate-500">正在加载企业详情...</p>
      </div>
    );
  }

  if (error || !enterprise) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
        <AlertCircle className="w-16 h-16 text-red-500 mb-6" />
        <h2 className="text-2xl font-bold mb-2">出错了</h2>
        <p className="text-slate-600 max-w-md">{error || '找不到该企业的信息'}</p>
        <button
          onClick={() => window.location.hash = 'enterprises-list'}
          className="mt-8 px-6 py-2 bg-blue-600 text-white rounded-xl font-bold"
        >
          返回企业名录
        </button>
      </div>
    );
  }

  return (
    <div className="animate-in slide-in-from-bottom duration-500">
      {/* Detail Hero */}
      <section className="relative h-[50vh] flex items-center">
        <div className="absolute inset-0">
          <ImageWithPlaceholder
            src={enterprise.bannerImage}
            placeholder={enterprise.bannerPlaceholder}
            alt={enterprise.name}
            className="w-full h-full object-cover"
            containerClassName="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/60 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
          <div className="inline-flex items-center space-x-2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium mb-6">
            <Activity className="w-4 h-4" />
            <span>展厅合作伙伴</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">{enterprise.name}</h1>
          <p className="text-xl text-blue-300 font-medium mb-8 max-w-xl">{enterprise.slogan}</p>
          <div className="flex items-center text-slate-300">
            <MapPin className="w-5 h-5 mr-2 text-blue-400" />
            <span>{enterprise.location}</span>
          </div>
        </div>
      </section>

      {/* Content Tabs-like Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Left Column: About */}
            <div className="lg:col-span-2 space-y-12">
              <div>
                <h2 className="text-3xl font-bold mb-6 flex items-center">
                  <Info className="mr-3 text-blue-600" /> 企业概况
                </h2>
                <p className="text-lg text-slate-600 leading-relaxed mb-6">
                  {enterprise.background}
                </p>
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <p className="text-slate-700 italic">
                    "{enterprise.description}"
                  </p>
                </div>
              </div>

              {/* Products */}
              <div>
                <h2 className="text-3xl font-bold mb-8">核心产品</h2>
                <div className="space-y-12">
                  {enterprise.products && enterprise.products.map((product, idx) => (
                    <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-8 group">
                      <div className="relative overflow-hidden rounded-2xl aspect-video bg-slate-100">
                        <ImageWithPlaceholder
                          src={product.image}
                          placeholder={product.placeholder}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          containerClassName="h-full w-full"
                        />
                      </div>
                      <div className="flex flex-col justify-center">
                        <h3 className="text-2xl font-bold mb-3">{product.name}</h3>
                        <p className="text-slate-600 mb-6">{product.description}</p>
                        <div className="grid grid-cols-2 gap-4">
                          {product.specs && Object.entries(product.specs).map(([key, value]) => (
                            <div key={key} className="bg-slate-50 p-3 rounded-lg">
                              <span className="block text-xs text-slate-500 uppercase font-semibold">{key}</span>
                              <span className="block text-sm font-bold text-slate-900">{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Scenarios & Contact */}
            <div className="space-y-10">
              <div className="bg-slate-900 text-white p-8 rounded-3xl sticky top-24">
                <h3 className="text-xl font-bold mb-6">应用场景</h3>
                <div className="space-y-4">
                  {enterprise.scenarios && enterprise.scenarios.map((scen, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                      <span className="text-slate-300">{scen}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-12 pt-12 border-t border-white/10">
                  <h4 className="font-bold mb-4">联系合作</h4>
                  <button className="w-full py-4 bg-blue-600 rounded-xl font-bold hover:bg-blue-700 transition-colors flex items-center justify-center">
                    索取产品手册 <ChevronRight className="ml-2 w-5 h-5" />
                  </button>
                  <p className="text-center mt-4 text-sm text-slate-400">我们将于24小时内回复您的申请</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EnterpriseDetail;
