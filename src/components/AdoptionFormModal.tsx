import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, Heart, PawPrint } from 'lucide-react';

interface AdoptionFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  petName: string;
}

export function AdoptionFormModal({ isOpen, onClose, petName }: AdoptionFormModalProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    livingSituation: '公寓 (Apartment)',
    yardSize: '无 (None)',
    experience: '',
    reason: '',
  });

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      onClose();
      // Reset form after closing animation
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          phone: '',
          email: '',
          address: '',
          livingSituation: '公寓 (Apartment)',
          yardSize: '无 (None)',
          experience: '',
          reason: '',
        });
      }, 300);
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-orange-900/40 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl max-h-[90vh] bg-white rounded-[2rem] shadow-2xl overflow-y-auto flex flex-col"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>

            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center p-12 text-center h-full min-h-[400px]"
              >
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 text-green-500">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-bold font-heading text-gray-800 mb-4">提交成功！</h2>
                <p className="text-gray-600 mb-8 max-w-md">
                  感谢您申请领养 <span className="font-bold text-orange-500">{petName}</span>。
                  我们的工作人员会仔细评估您的申请，并在1-3个工作日内与您联系。
                </p>
                <Heart className="w-8 h-8 text-rose-300 animate-pulse" />
              </motion.div>
            ) : (
              <div className="p-6 sm:p-10">
                <div className="mb-8">
                  <h2 className="text-2xl sm:text-3xl font-bold font-heading text-gray-800 flex items-center gap-3 mb-2">
                    <PawPrint className="w-8 h-8 text-orange-400" />
                    领养申请表
                  </h2>
                  <p className="text-gray-500 flex items-center gap-2">
                    您正在申请领养：<span className="font-bold text-orange-500 text-lg">{petName}</span>
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Info Group */}
                  <div className="space-y-4 bg-orange-50/50 p-6 rounded-2xl border border-orange-100/50">
                    <h3 className="font-bold text-orange-900 mb-2">个人及联系信息</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">姓名 Name *</label>
                        <input
                          required
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-400 focus:border-orange-400 outline-none transition-all"
                          placeholder="您的全名"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">联系电话 Phone *</label>
                        <input
                          required
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-400 focus:border-orange-400 outline-none transition-all"
                          placeholder="您的手机号码"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">电子邮箱 Email *</label>
                      <input
                        required
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-400 focus:border-orange-400 outline-none transition-all"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">详细地址 Address *</label>
                      <input
                        required
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-400 focus:border-orange-400 outline-none transition-all"
                        placeholder="您目前的居住地址"
                      />
                    </div>
                  </div>

                  {/* Living Situation Group */}
                  <div className="space-y-4 bg-teal-50/50 p-6 rounded-2xl border border-teal-100/50">
                    <h3 className="font-bold text-teal-900 mb-2">居住环境</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">住房类型 Living Situation *</label>
                        <select
                          name="livingSituation"
                          value={formData.livingSituation}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-400 focus:border-teal-400 outline-none transition-all bg-white"
                        >
                          <option value="公寓 (Apartment)">公寓 (Apartment)</option>
                          <option value="独立屋 (House)">独立屋 (House)</option>
                          <option value="镇屋 (Townhouse)">镇屋 (Townhouse)</option>
                          <option value="其他 (Other)">其他 (Other)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">是否有院子 Yard Size *</label>
                        <select
                          name="yardSize"
                          value={formData.yardSize}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-400 focus:border-teal-400 outline-none transition-all bg-white"
                        >
                          <option value="无 (None)">无院子 (None)</option>
                          <option value="小 (Small)">小院子 (Small)</option>
                          <option value="中 (Medium)">中等院子 (Medium)</option>
                          <option value="大 (Large)">大院子 (Large)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Experience & Reason */}
                  <div className="space-y-4 bg-rose-50/50 p-6 rounded-2xl border border-rose-100/50">
                    <h3 className="font-bold text-rose-900 mb-2">领养意向与经验</h3>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">养宠经验 Pet Experience *</label>
                      <textarea
                        required
                        name="experience"
                        value={formData.experience}
                        onChange={handleChange}
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition-all resize-none"
                        placeholder="请简述您以前是否有养过宠物的经验..."
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">为什么想领养 {petName}？ Reason *</label>
                      <textarea
                        required
                        name="reason"
                        value={formData.reason}
                        onChange={handleChange}
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition-all resize-none"
                        placeholder="带它回家的原因..."
                      />
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      className="w-full py-4 bg-orange-400 hover:bg-orange-500 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
                    >
                      <Heart className="w-5 h-5 fill-current" />
                      提交领养申请
                    </button>
                    <p className="text-xs text-gray-400 text-center mt-4">
                      * 提交申请即表示您保证所填信息的真实性，并同意我们通过以上方式与您联系。
                    </p>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
