import React from 'react';
import { motion } from 'motion/react';

const STEPS = [
  {
    number: '01',
    title: '線上預約見面',
    description:
      '挑選讓您心動的毛孩並填寫「我想認養」預約單，志工會在 24 小時內致電確認見面時段。',
  },
  {
    number: '02',
    title: '園區互動相處',
    description:
      '親臨暖陽園區與毛孩散步或陪玩，透過志工介紹深入認識牠的作息、飲食習慣與個性偏好。',
  },
  {
    number: '03',
    title: '居家環境溝通',
    description:
      '與照護員分享您的居住空間與門窗防護配置（貓咪需備妥安全防護網），確保毛孩安全入住。',
  },
  {
    number: '04',
    title: '簽約幸福回家',
    description:
      '完成晶片轉移與認養同意書簽署，帶著暖暖窩準備的新手嫁妝包，正式展開幸福生活。',
  },
];

const STORIES = [
  {
    family: '林先生與奶油（原名：布丁）',
    duration: '認養滿 1 年 4 個月',
    quote:
      '「剛來時奶油還會躲在沙發下，現在每天下班都第一個衝到玄關搖尾巴迎接我，整個家變得好有生氣。」',
  },
  {
    family: '張小姐與豆花（米克斯虎斑）',
    duration: '認養滿 9 個月',
    quote:
      '「志工在認養前非常細心說明貓咪的個性與防護細節，現在豆花每天早上都會準時來床邊呼嚕叫我起床。」',
  },
];

export const AdoptionProcess: React.FC = () => {
  return (
    <>
      <section
        id="process"
        className="border-t border-[#EAE5DC] bg-white py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#B8500B]">認養指南</p>
            <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.35rem)] font-extrabold tracking-tight text-[#1F1C18]">
              四個溫柔步驟，帶牠走進你的生活
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5C554E]">
              我們希望每一次媒合都是深思熟慮後的長久承諾，因此透過透明且友善的互動流程，陪您與毛孩建立信任。
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="border-t border-[#E5DFD5] pt-5"
              >
                <span className="text-sm font-extrabold tracking-wider text-[#E86A17] tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#1F1C18]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C554E]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="stories"
        className="border-t border-[#EAE5DC] bg-[#FAF9F7] py-16"
      >
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-semibold text-[#B8500B]">暖心日常</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#1F1C18]">
                來自認養家庭的真實回響
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C554E]">
                目前已有超過 128 位毛孩在台北與新北找到永遠的家，我們持續與認養人保持交流，見證每段陪伴的成長。
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:col-span-8">
              {STORIES.map((story) => (
                <blockquote
                  key={story.family}
                  className="rounded-2xl border border-[#EAE5DC] bg-white p-6"
                >
                  <p className="text-[15px] leading-relaxed text-[#1F1C18]">
                    {story.quote}
                  </p>
                  <footer className="mt-5 border-t border-[#F0ECE4] pt-4 text-xs text-[#5C554E]">
                    <span className="font-bold text-[#1F1C18]">
                      {story.family}
                    </span>
                    <span aria-hidden="true" className="mx-2 text-[#CFC7BB]">
                      ·
                    </span>
                    <span className="tabular-nums">{story.duration}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
