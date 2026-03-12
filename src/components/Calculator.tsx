import React, { useState } from 'react';
import { Calculator as CalcIcon, RefreshCw } from 'lucide-react';

export const Calculator: React.FC = () => {
  const [cin, setCin] = useState<string>('');
  const [cout, setCout] = useState<string>('');
  const [flow, setFlow] = useState<string>('');
  const [efficiency, setEfficiency] = useState<number | null>(null);
  const [load, setLoad] = useState<number | null>(null);

  const calculate = () => {
    const cInVal = parseFloat(cin);
    const cOutVal = parseFloat(cout);
    const flowVal = parseFloat(flow);

    if (!isNaN(cInVal) && !isNaN(cOutVal) && cInVal > 0) {
      const eff = ((cInVal - cOutVal) / cInVal) * 100;
      setEfficiency(Number(eff.toFixed(2)));
    } else {
      setEfficiency(null);
    }

    if (!isNaN(cInVal) && !isNaN(flowVal)) {
      const l = cInVal * flowVal;
      setLoad(Number(l.toFixed(2)));
    } else {
      setLoad(null);
    }
  };

  const reset = () => {
    setCin('');
    setCout('');
    setFlow('');
    setEfficiency(null);
    setLoad(null);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-emerald-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-emerald-100 rounded-lg">
          <CalcIcon className="w-6 h-6 text-emerald-600" />
        </div>
        <h2 className="text-xl font-bold text-emerald-900">Tính toán nhanh</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-emerald-700 mb-1">Nồng độ đầu vào (Cin - mg/m³)</label>
          <input
            type="number"
            value={cin}
            onChange={(e) => setCin(e.target.value)}
            className="w-full px-4 py-2 rounded-xl border border-emerald-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
            placeholder="Ví dụ: 500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-emerald-700 mb-1">Nồng độ đầu ra (Cout - mg/m³)</label>
          <input
            type="number"
            value={cout}
            onChange={(e) => setCout(e.target.value)}
            className="w-full px-4 py-2 rounded-xl border border-emerald-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
            placeholder="Ví dụ: 50"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-emerald-700 mb-1">Lưu lượng khí (Q - m³/h)</label>
          <input
            type="number"
            value={flow}
            onChange={(e) => setFlow(e.target.value)}
            className="w-full px-4 py-2 rounded-xl border border-emerald-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
            placeholder="Ví dụ: 1000"
          />
        </div>

        <div className="flex gap-3 pt-2">
          <button
            onClick={calculate}
            className="flex-1 bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200"
          >
            Tính toán
          </button>
          <button
            onClick={reset}
            className="p-3 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 transition-colors"
          >
            <RefreshCw className="w-6 h-6" />
          </button>
        </div>

        {(efficiency !== null || load !== null) && (
          <div className="mt-6 p-4 bg-emerald-50 rounded-xl border border-emerald-100 animate-in fade-in slide-in-from-bottom-2">
            <h3 className="text-sm font-bold text-emerald-800 uppercase tracking-wider mb-3">Kết quả</h3>
            <div className="space-y-2">
              {efficiency !== null && (
                <div className="flex justify-between items-center">
                  <span className="text-emerald-700">Hiệu suất xử lý (η):</span>
                  <span className="text-lg font-bold text-emerald-900">{efficiency}%</span>
                </div>
              )}
              {load !== null && (
                <div className="flex justify-between items-center">
                  <span className="text-emerald-700">Tải lượng khí (M):</span>
                  <span className="text-lg font-bold text-emerald-900">{load} mg/h</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
