
import React, { useState } from 'react';
import { Building2, Globe, Mail, Phone, Rocket, CheckCircle, Info, ChevronRight, Loader2, Sparkles, Layout, Plane } from 'lucide-react';
import ImageWithPlaceholder from './ImageWithPlaceholder';
import { applicationAPI } from '../services/api';

const ApplyToJoinPage: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState({
    companyName: '',
    website: '',
    category: 'eVTOL',
    contactName: '',
    contactPhone: '',
    contactEmail: '',
    exhibitType: 'physical',
    description: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    const result = await applicationAPI.create({
      company_name: formData.companyName,
      website: formData.website,
      category: formData.category,
      contact_name: formData.contactName,
      contact_phone: formData.contactPhone,
      contact_email: formData.contactEmail,
      exhibit_type: formData.exhibitType,
      description: formData.description
    });

    setIsSubmitting(false);

    if (result.success) {
      setIsSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setErrorMessage(result.error || '提交失败，请重试');
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-slate-50 px-4 animate-in fade-in zoom-in duration-500">
        <div className="max-w-xl w-full bg-white p-12 rounded-[3rem] shadow-2xl text-center border border-slate-100">
          <div className="w-24 h-24 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
            <CheckCircle className="w-12 h-12" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">入驻申请已提交</h2>
          <p className="text-slate-500 mb-10 leading-relaxed">
            感谢您对虹桥低空经济展贸中心的关注。我们的招商团队将在 3 个工作日内审阅您的资料，并与您取得联系。
          </p>
          <div className="space-y-4">
            <button
              onClick={() => window.location.hash = 'home'}
              className="w-full py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-all"
            >
              返回首页
            </button>
            <button
              onClick={() => window.location.hash = 'enterprises-list'}
              className="w-full py-4 bg-white text-slate-900 border border-slate-200 font-bold rounded-2xl hover:bg-slate-50 transition-all"
            >
              查看已入驻企业
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-700 bg-slate-50 min-h-screen pb-24">
      {/* Hero Banner */}
      <section className="bg-slate-900 py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <ImageWithPlaceholder
            src="image_1.jpg"
            alt="Business Center"
            className="w-full h-full object-cover grayscale"
            containerClassName="w-full h-full"
          />
          <div className="absolute inset-0 bg-blue-900/40 mix-blend-multiply"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 bg-blue-500/20 text-blue-300 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-blue-500/30">
              <Sparkles className="w-3 h-3" />
              <span>Partnership Opportunities</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              与低空领军者并肩 <br />
              <span className="text-blue-400">共筑三维交通未来</span>
            </h1>
            <p className="text-slate-300 text-lg md:text-xl font-light leading-relaxed">
              入驻虹桥枢纽核心展区，连接全球供应链与资本，加速您的低空梦想落地。
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 -mt-12 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Main Form Card */}
          <div className="lg:col-span-8 bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 p-8 md:p-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center">
              <Rocket className="w-6 h-6 mr-3 text-blue-600" /> 企业入驻意向表
            </h2>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Company Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 flex items-center">
                    <Building2 className="w-4 h-4 mr-2 text-blue-600" /> 企业全称
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="请输入注册公司名称"
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 flex items-center">
                    <Globe className="w-4 h-4 mr-2 text-blue-600" /> 公司官网
                  </label>
                  <input
                    type="url"
                    placeholder="https://www.example.com"
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  />
                </div>
              </div>

              {/* Category & Exhibit Type */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">业务类别</label>
                  <select
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all appearance-none"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    <option value="eVTOL">eVTOL 飞行器制造</option>
                    <option value="logistics">物流无人机</option>
                    <option value="infrastructure">起降设施/低空基建</option>
                    <option value="software">飞控软件/空域管理</option>
                    <option value="service">通用航空服务</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 flex items-center">
                    <Layout className="w-4 h-4 mr-2 text-blue-600" /> 展示需求
                  </label>
                  <select
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all appearance-none"
                    value={formData.exhibitType}
                    onChange={(e) => setFormData({ ...formData, exhibitType: e.target.value })}
                  >
                    <option value="physical">实机静展 (Physical Display)</option>
                    <option value="model">等比例模型 (Scale Model)</option>
                    <option value="digital">数字孪生/大屏展示 (Digital)</option>
                    <option value="simulator">飞行模拟器 (Simulator)</option>
                  </select>
                </div>
              </div>

              {/* Contact Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">联系人姓名</label>
                  <input required type="text" className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none"
                    value={formData.contactName} onChange={(e) => setFormData({ ...formData, contactName: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 flex items-center"><Phone className="w-3 h-3 mr-2" /> 电话</label>
                  <input required type="tel" className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none"
                    value={formData.contactPhone} onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 flex items-center"><Mail className="w-3 h-3 mr-2" /> 邮箱</label>
                  <input required type="email" className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none"
                    value={formData.contactEmail} onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">企业简介 & 入驻诉求</label>
                <textarea
                  rows={4}
                  placeholder="请简要介绍贵司产品特色，及希望展出的核心内容..."
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all resize-none"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                ></textarea>
              </div>

              <button
                disabled={isSubmitting}
                className="w-full py-5 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 shadow-xl shadow-blue-500/20 transition-all flex items-center justify-center disabled:opacity-70 active:scale-[0.98]"
              >
                {isSubmitting ? (
                  <><Loader2 className="w-5 h-5 mr-3 animate-spin" /> 处理中...</>
                ) : (
                  <>提交入驻意向 <ChevronRight className="ml-2 w-5 h-5" /></>
                )}
              </button>
            </form>
          </div>

          {/* Side Info Panel */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white">
              <h3 className="text-xl font-bold mb-8">入驻价值</h3>
              <div className="space-y-8">
                <div className="flex items-start group">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0 mt-1 mr-4 border border-blue-500/20">
                    <Rocket className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">品牌势能</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">虹桥枢纽核心区位，每日触达数万名高质量政商务人群与潜在客户。</p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0 mt-1 mr-4 border border-blue-500/20">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">资本对接</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">展厅定期举办低空产业投融资路演，助力企业快速获得资本青睐。</p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0 mt-1 mr-4 border border-blue-500/20">
                    <Info className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">政策直通车</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">提供民航审定咨询、政府专项补贴申报及产业落地配套服务。</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ApplyToJoinPage;
