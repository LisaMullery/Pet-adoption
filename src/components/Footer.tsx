import { Heart, Mail, Phone, MapPin, Instagram, Twitter, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-orange-50/80 border-t border-orange-100 pt-16 pb-8 mt-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-orange-500">
              <Heart className="w-8 h-8 fill-orange-400 pb-1" />
              <span className="font-heading text-2xl font-bold">温馨家园</span>
            </div>
            <p className="text-orange-900/60 leading-relaxed max-w-xs">
              我们致力于为每一只流浪或者寻找新家的毛孩子，找到属于它们的温暖归宿。每一个生命都值得被温柔以待。
            </p>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="font-heading font-bold text-orange-900 mb-6 text-lg">联系资讯</h4>
            <ul className="space-y-4 text-orange-900/70">
              <li className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-orange-500">
                  <Phone className="w-4 h-4" />
                </div>
                <span>+86 (400) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-orange-500">
                  <Mail className="w-4 h-4" />
                </div>
                <span>hello@warmpaws.org</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-orange-500">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>幸福市温暖路 520 号</span>
              </li>
            </ul>
          </div>

          {/* Social Links & Hours */}
          <div>
            <h4 className="font-heading font-bold text-orange-900 mb-6 text-lg">开放时间 & 关注我们</h4>
            <div className="space-y-4 text-orange-900/70 mb-6">
              <p>周一至周五: 10:00 - 18:00</p>
              <p>周末及节假日: 09:00 - 20:00</p>
            </div>
            <div className="flex gap-3">
              {[Instagram, Twitter, Facebook].map((Icon, idx) => (
                <button
                  key={idx}
                  className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-orange-400 hover:text-white hover:bg-orange-400 transition-colors cursor-pointer"
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-orange-200/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-orange-900/50 text-sm">
          <p>© {new Date().getFullYear()} 温馨家园动物领养中心. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-orange-500 transition-colors">隐私政策</a>
            <a href="#" className="hover:text-orange-500 transition-colors">服务条款</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
