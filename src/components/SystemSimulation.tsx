import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Info, Factory, Wind, Droplets, Fan, ArrowRight } from 'lucide-react';

const devices = [
  { id: 'source', name: 'Nguồn phát thải', icon: Factory, color: 'bg-gray-500', desc: 'Nơi phát sinh khí thải ô nhiễm từ quá trình sản xuất.' },
  { id: 'cyclone', name: 'Cyclone', icon: Wind, color: 'bg-blue-500', desc: 'Thiết bị tách bụi thô bằng lực ly tâm.' },
  { id: 'absorber', name: 'Tháp hấp thụ', icon: Droplets, color: 'bg-cyan-500', desc: 'Xử lý khí độc (SO2, NOx) bằng dung dịch hấp thụ.' },
  { id: 'fan', name: 'Quạt hút', icon: Fan, color: 'bg-emerald-500', desc: 'Tạo áp suất âm để vận chuyển dòng khí qua hệ thống.' },
  { id: 'chimney', name: 'Ống khói', icon: Factory, color: 'bg-slate-700', desc: 'Phát tán khí sạch sau xử lý vào khí quyển.' },
];

export const SystemSimulation: React.FC = () => {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-emerald-100">
      <h2 className="text-2xl font-bold text-emerald-900 mb-8 flex items-center gap-2">
        <Info className="w-6 h-6 text-emerald-600" />
        Mô phỏng hệ thống xử lý
      </h2>

      <div className="relative flex flex-wrap justify-center items-center gap-4 md:gap-8 min-h-[200px]">
        {devices.map((device, index) => (
          <React.Fragment key={device.id}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelected(device.id)}
              className={`relative z-10 p-4 rounded-2xl flex flex-col items-center gap-2 transition-all shadow-lg ${
                selected === device.id ? 'ring-4 ring-emerald-400 ring-offset-2' : ''
              } ${device.color} text-white w-32 h-32 justify-center`}
            >
              <device.icon className={`w-10 h-10 ${device.id === 'fan' ? 'animate-spin-slow' : ''}`} />
              <span className="text-xs font-bold text-center leading-tight">{device.name}</span>
            </motion.button>
            
            {index < devices.length - 1 && (
              <div className="hidden md:flex items-center">
                <ArrowRight className="text-emerald-300 w-6 h-6 animate-pulse" />
              </div>
            )}
          </React.Fragment>
        ))}

        {/* Flow Animation Line (Simplified) */}
        <div className="absolute top-1/2 left-0 w-full h-1 bg-emerald-50 -translate-y-1/2 -z-0 hidden md:block" />
      </div>

      <AnimatePresence mode="wait">
        {selected ? (
          <motion.div
            key={selected}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-10 p-6 bg-emerald-50 rounded-2xl border border-emerald-100"
          >
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-xl ${devices.find(d => d.id === selected)?.color} text-white`}>
                {React.createElement(devices.find(d => d.id === selected)!.icon, { className: 'w-6 h-6' })}
              </div>
              <div>
                <h3 className="text-lg font-bold text-emerald-900 mb-2">
                  {devices.find(d => d.id === selected)?.name}
                </h3>
                <p className="text-emerald-700 leading-relaxed">
                  {devices.find(d => d.id === selected)?.desc}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div className="bg-white p-3 rounded-lg border border-emerald-100">
                    <span className="text-[10px] uppercase font-bold text-emerald-400 block mb-1">Trạng thái</span>
                    <span className="text-sm font-semibold text-emerald-800">Đang hoạt động</span>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-emerald-100">
                    <span className="text-[10px] uppercase font-bold text-emerald-400 block mb-1">Hiệu suất dự kiến</span>
                    <span className="text-sm font-semibold text-emerald-800">85 - 99%</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="mt-10 text-center text-emerald-400 italic">
            Click vào từng thiết bị để xem chi tiết nguyên lý hoạt động
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
