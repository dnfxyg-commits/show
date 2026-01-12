
import React from 'react';

interface FooterProps {
  onAppointmentClick?: () => void;
  onJoinClick?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onAppointmentClick, onJoinClick }) => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2 pr-12">
            <h3 className="text-white text-xl font-bold mb-6">
              低空经济展厅平台
            </h3>
            <p className="max-w-md leading-relaxed text-slate-400">
              虹桥长三角低空经济展贸中心致力于构建低空经济产业链生态圈，为政府、企业、资本提供高效的撮合与展示平台。
            </p>
          </div>
          
          <div className="relative">
            <h4 className="text-white font-bold mb-6">快捷链接</h4>
            <div className="border border-blue-500/30 p-6 -m-2 rounded-xl">
              <ul className="space-y-4">
                <li><a href="#home" className="hover:text-blue-400 transition-colors block text-sm">关于展厅</a></li>
                <li><button onClick={onAppointmentClick} className="hover:text-blue-400 transition-colors text-left block text-sm">预约参观</button></li>
                <li><button onClick={onJoinClick} className="hover:text-blue-400 transition-colors text-left block text-sm">入驻申请</button></li>
                <li><a href="#news-list" className="hover:text-blue-400 transition-colors block text-sm font-medium">行业动态</a></li>
              </ul>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">联系我们</h4>
            <ul className="space-y-4 text-sm leading-relaxed">
              <li className="flex flex-col">
                <span className="text-slate-500">客服热线：</span>
                <span className="text-slate-300">400-888-2025</span>
              </li>
              <li className="flex flex-col">
                <span className="text-slate-500">展厅地址：</span>
                <span className="text-slate-300">上海市虹桥国际枢纽核心区</span>
              </li>
              <li className="flex flex-col">
                <span className="text-slate-500">工作时间：</span>
                <span className="text-slate-300">周一至周日 09:00 - 18:00</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs tracking-wide">
          <p className="text-slate-500">© 2025 虹桥长三角低空经济展贸中心 版权所有</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">隐私政策</a>
            <a href="#" className="hover:text-white transition-colors">服务条款</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
