import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Book, ChevronRight, CheckCircle, Wind, RotateCw, Droplets, Leaf, Info, AlertCircle, Lightbulb } from 'lucide-react';
import { TOPICS } from '../data/mockData';
import { useApp } from '../context/AppContext';

const iconMap: any = {
  Wind: Wind,
  RotateCw: RotateCw,
  Droplets: Droplets,
  Leaf: Leaf,
};

export const TheoryReview: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { updateProgress } = useApp();
  const topicId = searchParams.get('topic') || TOPICS[0].id;
  const currentTopic = TOPICS.find(t => t.id === topicId) || TOPICS[0];

  const [showFormula, setShowFormula] = useState(false);

  useEffect(() => {
    // Simulate progress update when reading a topic
    const topicIndex = TOPICS.findIndex(t => t.id === topicId);
    const newProgress = Math.round(((topicIndex + 1) / TOPICS.length) * 100);
    updateProgress(newProgress);
  }, [topicId]);

  const Icon = iconMap[currentTopic.icon];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Sidebar Navigation */}
      <aside className="lg:col-span-1 space-y-4">
        <h3 className="text-sm font-black text-emerald-400 uppercase tracking-widest mb-4 px-4">Danh mục chuyên đề</h3>
        <div className="space-y-2">
          {TOPICS.map((topic) => (
            <button
              key={topic.id}
              onClick={() => setSearchParams({ topic: topic.id })}
              className={`w-full text-left px-4 py-3 rounded-2xl font-bold transition-all flex items-center gap-3 ${
                topicId === topic.id
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100'
                  : 'text-emerald-600 hover:bg-emerald-50'
              }`}
            >
              {React.createElement(iconMap[topic.icon], { className: 'w-5 h-5' })}
              <span className="truncate">{topic.title}</span>
            </button>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:col-span-3 space-y-8">
        <motion.div
          key={topicId}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-emerald-100"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="p-4 bg-emerald-50 rounded-2xl text-emerald-600">
              <Icon className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-black text-emerald-900">{currentTopic.title}</h1>
              <p className="text-emerald-500 font-medium">{currentTopic.description}</p>
            </div>
          </div>

          <div className="prose prose-emerald max-w-none">
            <section className="mb-10">
              <h2 className="text-xl font-bold text-emerald-900 mb-4 flex items-center gap-2">
                <Info className="w-5 h-5 text-emerald-600" />
                Khái niệm & Nguyên lý
              </h2>
              <div className="bg-emerald-50/50 p-6 rounded-2xl border border-emerald-50 text-emerald-800 leading-relaxed">
                {currentTopic.content}
              </div>
            </section>

            <section className="mb-10">
              <h2 className="text-xl font-bold text-emerald-900 mb-4 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-emerald-600" />
                Đặc điểm nổi bật
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-6 bg-white rounded-2xl border border-emerald-100 shadow-sm">
                  <h3 className="font-bold text-emerald-700 mb-3 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                    Ưu điểm
                  </h3>
                  <ul className="text-sm text-emerald-600 space-y-2">
                    <li>• Hiệu suất xử lý ổn định</li>
                    <li>• Dễ dàng vận hành và bảo trì</li>
                    <li>• Chi phí đầu tư hợp lý</li>
                  </ul>
                </div>
                <div className="p-6 bg-white rounded-2xl border border-red-100 shadow-sm">
                  <h3 className="font-bold text-red-700 mb-3 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-red-500" />
                    Nhược điểm
                  </h3>
                  <ul className="text-sm text-red-600 space-y-2">
                    <li>• Cần diện tích lắp đặt lớn</li>
                    <li>• Tiêu tốn năng lượng cho quạt hút</li>
                    <li>• Phát sinh bùn thải/nước thải thứ cấp</li>
                  </ul>
                </div>
              </div>
            </section>

            {currentTopic.formula && (
              <section className="mb-10">
                <h2 className="text-xl font-bold text-emerald-900 mb-4 flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-emerald-600" />
                  Công thức tính toán
                </h2>
                <div className="bg-emerald-900 p-8 rounded-3xl text-white relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                    <Calculator className="w-24 h-24" />
                  </div>
                  <div className="relative z-10 text-center">
                    <p className="text-emerald-300 text-sm font-bold uppercase tracking-widest mb-4">Hiệu suất xử lý (η)</p>
                    <div className="text-3xl font-mono font-bold mb-6">
                      {showFormula ? currentTopic.formula : 'η = (Cin - Cout) / Cin * 100%'}
                    </div>
                    <button
                      onClick={() => setShowFormula(!showFormula)}
                      className="px-6 py-2 bg-white/10 hover:bg-white/20 rounded-full text-sm font-bold transition-all border border-white/20"
                    >
                      {showFormula ? 'Ẩn công thức' : 'Hiện công thức chi tiết'}
                    </button>
                  </div>
                </div>
              </section>
            )}
          </div>

          <div className="mt-12 pt-8 border-t border-emerald-50 flex justify-between items-center">
            <p className="text-sm text-emerald-400 italic">Bạn đã hoàn thành chuyên đề này!</p>
            <button 
              onClick={() => {
                const nextIdx = (TOPICS.findIndex(t => t.id === topicId) + 1) % TOPICS.length;
                setSearchParams({ topic: TOPICS[nextIdx].id });
              }}
              className="flex items-center gap-2 font-bold text-emerald-600 hover:gap-3 transition-all"
            >
              Chuyên đề tiếp theo <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

const Calculator = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
    <line x1="8" x2="16" y1="6" y2="6" />
    <line x1="16" x2="16" y1="14" y2="18" />
    <path d="M16 10h.01" />
    <path d="M12 10h.01" />
    <path d="M8 10h.01" />
    <path d="M12 14h.01" />
    <path d="M8 14h.01" />
    <path d="M12 18h.01" />
    <path d="M8 18h.01" />
  </svg>
);
