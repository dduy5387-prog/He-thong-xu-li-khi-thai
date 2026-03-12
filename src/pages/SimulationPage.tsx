import React from 'react';
import { SystemSimulation } from '../components/SystemSimulation';
import { Activity } from 'lucide-react';

export const SimulationPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      <div className="text-center max-w-2xl mx-auto">
        <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Activity className="w-8 h-8 text-emerald-600" />
        </div>
        <h1 className="text-4xl font-black text-emerald-900 mb-4">Mô phỏng hệ thống</h1>
        <p className="text-emerald-600 text-lg">
          Trực quan hóa quy trình xử lý khí thải từ nguồn phát thải đến khi thoát ra môi trường. 
          Click vào các thiết bị để tìm hiểu sâu hơn.
        </p>
      </div>

      <SystemSimulation />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-emerald-100">
          <h3 className="font-bold text-emerald-900 mb-3">Dòng khí (Gas Flow)</h3>
          <p className="text-sm text-emerald-600 leading-relaxed">
            Dòng khí được vận chuyển nhờ quạt hút, tạo áp suất âm giúp khí không bị rò rỉ ra môi trường xung quanh trước khi xử lý.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-emerald-100">
          <h3 className="font-bold text-emerald-900 mb-3">Xử lý bụi (Dust Removal)</h3>
          <p className="text-sm text-emerald-600 leading-relaxed">
            Các hạt bụi có kích thước lớn được tách tại Cyclone, bụi mịn hơn sẽ được giữ lại tại các thiết bị lọc túi hoặc lọc tĩnh điện.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-emerald-100">
          <h3 className="font-bold text-emerald-900 mb-3">Hấp thụ khí độc</h3>
          <p className="text-sm text-emerald-600 leading-relaxed">
            Dung dịch hấp thụ (thường là nước hoặc kiềm) được phun từ trên xuống để hòa tan các khí axit như SO2, NOx.
          </p>
        </div>
      </div>
    </div>
  );
};
