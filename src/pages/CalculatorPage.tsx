import React from 'react';
import { Calculator } from '../components/Calculator';
import { Calculator as CalcIcon } from 'lucide-react';

export const CalculatorPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-12">
      <div className="text-center max-w-2xl mx-auto">
        <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <CalcIcon className="w-8 h-8 text-emerald-600" />
        </div>
        <h1 className="text-4xl font-black text-emerald-900 mb-4">Công cụ tính toán</h1>
        <p className="text-emerald-600 text-lg">
          Hỗ trợ tính toán nhanh hiệu suất xử lý và tải lượng khí thải dựa trên các thông số đo đạc thực tế.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <Calculator />
        
        <div className="space-y-8">
          <div className="bg-emerald-900 p-8 rounded-3xl text-white">
            <h3 className="text-xl font-bold mb-4">Hướng dẫn sử dụng</h3>
            <ul className="space-y-4 text-emerald-100 text-sm">
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center shrink-0">1</span>
                <span>Nhập nồng độ chất ô nhiễm tại đầu vào (trước thiết bị xử lý).</span>
              </li>
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center shrink-0">2</span>
                <span>Nhập nồng độ chất ô nhiễm tại đầu ra (sau thiết bị xử lý).</span>
              </li>
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center shrink-0">3</span>
                <span>Nhập lưu lượng khí thải để tính toán tải lượng phát thải ra môi trường.</span>
              </li>
            </ul>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-emerald-100">
            <h4 className="font-bold text-emerald-900 mb-2">Lưu ý quan trọng:</h4>
            <p className="text-sm text-emerald-600 leading-relaxed">
              Đảm bảo các đơn vị đo lường (mg/m³, m³/h) là thống nhất để kết quả tính toán chính xác nhất. 
              Hiệu suất xử lý lý tưởng thường nằm trong khoảng 80-99% tùy loại thiết bị.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
