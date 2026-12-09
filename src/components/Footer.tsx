import React from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-[#1F1C18] text-[#FAF9F7]">
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <p className="text-xl font-extrabold tracking-tight text-white">
              毛孩暖暖窩動物認養中心
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#CFC7BB]">
              致力於流浪犬貓救援、完整醫療照護與負責任送養。我們相信每一次相遇，都能為兩個生命帶來長久的溫暖陪伴。
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm font-medium text-[#F59E0B]">
              <a
                href="#contact"
                className="transition-colors hover:text-[#FBBF24] hover:underline hover:underline-offset-4"
              >
                Facebook 粉絲專頁
              </a>
              <a
                href="#contact"
                className="transition-colors hover:text-[#FBBF24] hover:underline hover:underline-offset-4"
              >
                Instagram 日常紀錄
              </a>
              <a
                href="#contact"
                className="transition-colors hover:text-[#FBBF24] hover:underline hover:underline-offset-4"
              >
                LINE 官方帳號
              </a>
            </div>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-bold tracking-wide text-white">
              聯絡資訊
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#DFD8CE]">
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]"
                  aria-hidden="true"
                />
                <span>
                  認養專線：
                  <a
                    href="tel:0223456789"
                    className="tabular-nums hover:text-white hover:underline"
                  >
                    (02) 2345-6789
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]"
                  aria-hidden="true"
                />
                <span>
                  電子信箱：
                  <a
                    href="mailto:hello@warmpaws.org.tw"
                    className="hover:text-white hover:underline"
                  >
                    hello@warmpaws.org.tw
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]"
                  aria-hidden="true"
                />
                <span>園區地址：台北市大安區暖陽路 128 號 1 樓</span>
              </li>
            </ul>
          </div>

          {/* Visiting Hours */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold tracking-wide text-white">
              開放參觀時間
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#DFD8CE] tabular-nums">
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]"
                  aria-hidden="true"
                />
                <div>
                  <p>週二至週五：13:00 – 19:00</p>
                  <p className="mt-1">週六及週日：11:00 – 20:00</p>
                  <p className="mt-1 text-[#A89F94]">
                    每週一公休（園區消毒與毛孩休息日）
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/12 pt-6 text-xs text-[#A89F94] sm:flex-row sm:items-center">
          <p>© 2026 毛孩暖暖窩動物認養小站 · 領養代替購買，愛牠一輩子</p>
          <p>台北市動物保護處合法立案輔導民間送養單位</p>
        </div>
      </div>
    </footer>
  );
};
