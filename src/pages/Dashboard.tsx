import React from 'react';
import { motion } from 'motion/react';
import { Search, GraduationCap, BookOpen, Trophy, ArrowRight, Wind, RotateCw, Droplets, Leaf } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';
import { TOPICS } from '../data/mockData';

const iconMap: any = {
  Wind: Wind,
  RotateCw: RotateCw,
  Droplets: Droplets,
  Leaf: Leaf,
};

export const Dashboard: React.FC = () => {
  const { progress, averageScore, quizScores } = useApp();
  const [search, setSearch] = React.useState('');

  const filteredTopics = TOPICS.filter(t => 
    t.title.toLowerCase().includes(search.toLowerCase()) || 
    t.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-emerald-900 mb-2">Chào mừng bạn quay lại! 👋</h1>
          <p className="text-emerald-600 font-medium">Hôm nay bạn muốn ôn tập chuyên đề nào?</p>
        </div>
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Tìm kiếm chuyên đề..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-emerald-100 focus:ring-4 focus:ring-emerald-100 focus:border-emerald-400 outline-none transition-all bg-white shadow-sm"
          />
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-emerald-100 flex items-center gap-4">
          <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center">
            <BookOpen className="w-7 h-7 text-emerald-600" />
          </div>
          <div>
            <p className="text-sm font-bold text-emerald-400 uppercase tracking-wider">Tiến độ học tập</p>
            <div className="flex items-center gap-3">
              <span className="text-2xl font-black text-emerald-900">{progress}%</span>
              <div className="flex-1 h-2 bg-emerald-50 rounded-full w-24 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className="h-full bg-emerald-500"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-emerald-100 flex items-center gap-4">
          <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center">
            <Trophy className="w-7 h-7 text-amber-600" />
          </div>
          <div>
            <p className="text-sm font-bold text-amber-400 uppercase tracking-wider">Điểm trung bình</p>
            <p className="text-2xl font-black text-emerald-900">{averageScore.toFixed(1)}/10</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-emerald-100 flex items-center gap-4">
          <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center">
            <GraduationCap className="w-7 h-7 text-blue-600" />
          </div>
          <div>
            <p className="text-sm font-bold text-blue-400 uppercase tracking-wider">Bài quiz đã làm</p>
            <p className="text-2xl font-black text-emerald-900">{quizScores.length} bài</p>
          </div>
        </div>
      </div>

      {/* Topics Grid */}
      <section>
        <h2 className="text-2xl font-bold text-emerald-900 mb-6">Chuyên đề ôn tập</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredTopics.map((topic, idx) => {
            const Icon = iconMap[topic.icon];
            return (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group bg-white p-6 rounded-3xl shadow-sm border border-emerald-100 hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-100 transition-all cursor-pointer relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Icon className="w-20 h-20" />
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-emerald-900 mb-2">{topic.title}</h3>
                  <p className="text-sm text-emerald-600 mb-6 line-clamp-2">{topic.description}</p>
                  <Link 
                    to={`/theory?topic=${topic.id}`}
                    className="flex items-center gap-2 text-sm font-bold text-emerald-600 group-hover:gap-3 transition-all"
                  >
                    Bắt đầu học <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Quick Actions */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link to="/quiz" className="bg-emerald-900 p-8 rounded-3xl text-white flex items-center justify-between group overflow-hidden relative">
          <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:scale-110 transition-transform">
            <GraduationCap className="w-48 h-48" />
          </div>
          <div className="relative z-10">
            <h3 className="text-2xl font-black mb-2">Làm bài trắc nghiệm</h3>
            <p className="text-emerald-300 font-medium">Kiểm tra lại kiến thức đã học ngay!</p>
          </div>
          <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-emerald-900 transition-all">
            <ArrowRight className="w-6 h-6" />
          </div>
        </Link>

        <Link to="/simulation" className="bg-emerald-600 p-8 rounded-3xl text-white flex items-center justify-between group overflow-hidden relative">
          <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:scale-110 transition-transform">
            <Wind className="w-48 h-48" />
          </div>
          <div className="relative z-10">
            <h3 className="text-2xl font-black mb-2">Mô phỏng hệ thống</h3>
            <p className="text-emerald-100 font-medium">Trực quan hóa quy trình xử lý khí thải.</p>
          </div>
          <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-emerald-600 transition-all">
            <ArrowRight className="w-6 h-6" />
          </div>
        </Link>
      </section>
    </div>
  );
};
