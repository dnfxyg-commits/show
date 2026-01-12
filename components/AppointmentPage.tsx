
import React, { useState } from 'react';
import { Calendar, Clock, User, Phone, Building, MessageSquare, CheckCircle, ArrowLeft, Loader2 } from 'lucide-react';
import ImageWithPlaceholder from './ImageWithPlaceholder';
import { appointmentAPI } from '../services/api';

const AppointmentPage: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    company: '',
    date: '',
    timeSlot: 'morning',
    purpose: 'business',
    note: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    const result = await appointmentAPI.create({
      name: formData.name,
      phone: formData.phone,
      company: formData.company,
      date: formData.date,
      time_slot: formData.timeSlot,
      purpose: formData.purpose,
      note: formData.note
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
        <div className="max-w-lg w-full bg-white p-12 rounded-[3rem] shadow-2xl text-center">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="w-12 h-12" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">预约提交成功</h2>
          <p className="text-slate-500 mb-10 leading-relaxed">
            您的预约申请已收到。我们的工作人员将在24小时内联系您确认详细信息。请保持电话畅通。
          </p>
          <button
            onClick={() => window.location.hash = 'home'}
            className="px-8 py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-all flex items-center justify-center mx-auto"
          >
            <ArrowLeft className="w-5 h-5 mr-2" /> 返回首页
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-700 bg-slate-50 min-h-screen pb-24">
      {/* Page Hero */}
      <section className="bg-slate-900 py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <ImageWithPlaceholder
            src="image_1.jpg"
            alt="Hall"
            className="w-full h-full object-cover"
            containerClassName="w-full h-full"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">预约参观</h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            亲身感受低空飞行的魅力。填写下方信息，我们将为您定制专属的参观行程。
          </p>
        </div>
      </section>

      {/* Appointment Form */}
      <section className="max-w-5xl mx-auto px-4 -mt-10 relative z-20">
        <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden grid grid-cols-1 lg:grid-cols-5">

          {/* Form Side */}
          <div className="lg:col-span-3 p-8 md:p-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">申请表单</h2>

            {errorMessage && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 flex items-center">
                    <User className="w-4 h-4 mr-2 text-blue-600" /> 姓名
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="请输入您的姓名"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 flex items-center">
                    <Phone className="w-4 h-4 mr-2 text-blue-600" /> 联系电话
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="请输入手机号"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 flex items-center">
                  <Building className="w-4 h-4 mr-2 text-blue-600" /> 单位名称
                </label>
                <input
                  type="text"
                  placeholder="公司或机构名称（选填）"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-blue-600" /> 预约日期
                  </label>
                  <input
                    required
                    type="date"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 flex items-center">
                    <Clock className="w-4 h-4 mr-2 text-blue-600" /> 预约时段
                  </label>
                  <select
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                    value={formData.timeSlot}
                    onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                  >
                    <option value="morning">上午 (09:00 - 12:00)</option>
                    <option value="afternoon">下午 (14:00 - 17:00)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">参观目的</label>
                <div className="grid grid-cols-3 gap-3">
                  {['business', 'academic', 'individual'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFormData({ ...formData, purpose: type })}
                      className={`py-2 rounded-xl text-xs font-bold transition-all border ${formData.purpose === type
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                        }`}
                    >
                      {type === 'business' ? '商务洽谈' : type === 'academic' ? '研学考察' : '个人参观'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 flex items-center">
                  <MessageSquare className="w-4 h-4 mr-2 text-blue-600" /> 特殊需求 (选填)
                </label>
                <textarea
                  rows={3}
                  placeholder="如果您有特殊需求或关注的机型，请在此说明"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all resize-none"
                  value={formData.note}
                  onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                ></textarea>
              </div>

              <button
                disabled={isSubmitting}
                className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> 正在提交...</>
                ) : '提交预约申请'}
              </button>
            </form>
          </div>

          {/* Info Side */}
          <div className="lg:col-span-2 bg-slate-900 p-8 md:p-12 text-white flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold mb-6">温馨提示</h3>
              <ul className="space-y-6">
                <li className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-[10px] mr-4 shrink-0 mt-0.5">01</div>
                  <p className="text-slate-400 text-sm">由于展馆参观人数较多，请至少提前 2 个工作日进行预约。</p>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-[10px] mr-4 shrink-0 mt-0.5">02</div>
                  <p className="text-slate-400 text-sm">商务洽谈及大型团体预约，我们将为您安排专门的讲解人员及会议空间。</p>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-[10px] mr-4 shrink-0 mt-0.5">03</div>
                  <p className="text-slate-400 text-sm">参观当日请携带有效证件，并于预约时段准时到达展厅正门服务台。</p>
                </li>
              </ul>
            </div>

            <div className="mt-12 pt-12 border-t border-white/10">
              <h4 className="font-bold mb-4">需要帮助？</h4>
              <p className="text-slate-400 text-sm mb-2">预约专线: 400-888-2025</p>
              <p className="text-slate-400 text-sm">邮箱: visit@lowaltitude-hongqiao.com</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AppointmentPage;
