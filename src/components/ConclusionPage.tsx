import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  CHALLENGES_AND_SOLUTIONS,
  CONCLUSION_REFLECTION,
  CORE_SKILLS_LEARNED,
  PROUDEST_HIGHLIGHTS,
  PageRoute,
  StudentProfile,
} from '../data/portfolioData';

interface ConclusionPageProps {
  profile: StudentProfile;
  onNavigate: (page: PageRoute) => void;
}

export const ConclusionPage: React.FC<ConclusionPageProps> = ({
  profile,
  onNavigate,
}) => {
  const [activeSkillIdx, setActiveSkillIdx] = useState<number>(4);
  const activeSkill = CORE_SKILLS_LEARNED[activeSkillIdx];

  const cx = 165;
  const cy = 152;
  const maxR = 100;
  const angleAt = (i: number) =>
    -Math.PI / 2 + (i * 2 * Math.PI) / CORE_SKILLS_LEARNED.length;
  const pointAt = (i: number, pct: number) => {
    const r = (pct / 100) * maxR;
    return [cx + Math.cos(angleAt(i)) * r, cy + Math.sin(angleAt(i)) * r];
  };
  const polygonPoints = (pct: number) =>
    CORE_SKILLS_LEARNED.map((_, i) =>
      pointAt(i, pct).map((v) => v.toFixed(1)).join(',')
    ).join(' ');
  const dataPolygon = CORE_SKILLS_LEARNED.map((sk, i) =>
    pointAt(i, sk.masteryLevel).map((v) => v.toFixed(1)).join(',')
  ).join(' ');

  return (
    <div className="animate-fade-up">
      {/* PHẦN 1: Trải nghiệm & Cảm nhận cá nhân — Không lồng ghép chủ đề */}
      <section
        id="phan-1-cam-nhan"
        className="border-b border-[#CFD9EE] dark:border-[#2A3B5E] bg-[#EEF3FC] dark:bg-[#101728] py-14 md:py-20 transition-colors"
      >
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="max-w-2xl mb-10">
            <p className="text-[13px] font-medium text-[#3A64A8] dark:text-[#8CB7F5] mb-2">
              Trang Tổng kết · Phần 1
            </p>
            <h1 className="font-serif italic text-[clamp(2.1rem,3.6vw,3rem)] font-semibold leading-[1.14] text-[#3A64A8] dark:text-[#8CB7F5]">
              Trải nghiệm &amp; Cảm nhận cá nhân
            </h1>
            <p className="mt-3 text-[14.5px] text-[#4C5E7D] dark:text-[#AEBCD9]">
              Nhìn lại quá trình học 6 tuần của học phần {profile.courseName}.
            </p>
          </div>

          <div className="bg-[#FFFFFF] dark:bg-[#1A253F] border border-[#CFD9EE] dark:border-[#2A3B5E] rounded-3xl p-7 md:p-11 space-y-6">
            <blockquote className="font-serif italic text-[1.32rem] md:text-[1.58rem] leading-[1.52] text-[#1D2B44] dark:text-[#F1F4FB] max-w-[54ch]">
              “{CONCLUSION_REFLECTION.leadQuote}”
            </blockquote>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#E3EAF6] dark:border-[#2A3B5E] text-[15px] leading-[1.74] text-[#4C5E7D] dark:text-[#BCC8E1]">
              {CONCLUSION_REFLECTION.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="pt-5 border-t border-[#E3EAF6] dark:border-[#2A3B5E] flex flex-wrap items-center justify-between gap-3 text-[13px] text-[#6B7D9B] dark:text-[#96A9CD]">
              <span className="font-semibold text-[#3A64A8] dark:text-[#F8DF8C]">
                {profile.fullName}
              </span>
              <span className="font-mono tabular-nums">
                MSSV {profile.studentId} · {profile.className} · {profile.academicYear}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* PHẦN 2: Kiến thức & Kỹ năng quan trọng nhất đã học */}
      <section
        id="phan-2-kien-thuc-ky-nang"
        className="border-b border-[#CFD9EE] dark:border-[#2A3B5E] bg-[#FFFFFF] dark:bg-[#151F36] py-16 md:py-22 transition-colors"
      >
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-[13px] font-medium text-[#3A64A8] dark:text-[#8CB7F5] mb-2">
              Phần 2 · Năng lực tích lũy
            </p>
            <h2 className="font-serif italic text-[clamp(1.85rem,3vw,2.45rem)] font-semibold leading-[1.18] text-[#1D2B44] dark:text-[#F1F4FB]">
              Kiến thức &amp; Kỹ năng quan trọng nhất
            </h2>
            <p className="mt-3 text-[15px] leading-[1.68] text-[#4C5E7D] dark:text-[#AEBCD9]">
              Sáu kỹ năng chính mình tích lũy được qua 6 tuần thực hành, kèm mức độ tự tin tự đánh
              giá và ứng dụng vào việc học.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 divide-y divide-[#E0E7F5] dark:divide-[#2A3B5E]">
              {CORE_SKILLS_LEARNED.map((sk, idx) => {
                const isActive = idx === activeSkillIdx;
                return (
                  <button
                    key={sk.id}
                    type="button"
                    onClick={() => setActiveSkillIdx(idx)}
                    className="w-full text-left py-5 first:pt-0 last:pb-0 transition-colors cursor-pointer group"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-[12.5px] font-semibold text-[#3A64A8] dark:text-[#F8DF8C] tabular-nums">
                          0{idx + 1}.
                        </span>
                        <h3
                          className={`font-serif text-[1.15rem] font-semibold transition-colors ${
                            isActive
                              ? 'text-[#3A64A8] dark:text-[#8CB7F5]'
                              : 'text-[#1D2B44] dark:text-[#F1F4FB] group-hover:text-[#3A64A8] dark:group-hover:text-[#8CB7F5]'
                          }`}
                        >
                          {sk.label}
                        </h3>
                      </div>
                      <span className="font-mono text-[12px] text-[#6B7D9B] dark:text-[#96A9CD] tabular-nums">
                        {sk.weekRef}
                      </span>
                    </div>

                    <p className="mt-2 pl-7 text-[14px] leading-[1.65] text-[#4C5E7D] dark:text-[#BCC8E1]">
                      {sk.description}
                    </p>
                    <div className="mt-2.5 pl-7 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                      <div className="flex-1 min-w-[140px] h-2 bg-[#E4ECFA] dark:bg-[#223052] rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-colors ${
                            isActive
                              ? 'bg-[#3A64A8] dark:bg-[#8CB7F5]'
                              : 'bg-[#9CB6E2] dark:bg-[#3F5D94]'
                          }`}
                          style={{ width: `${sk.masteryLevel}%` }}
                        />
                      </div>
                      <span className="font-mono text-[12px] font-semibold text-[#1D2B44] dark:text-[#F1F4FB] tabular-nums">
                        {sk.masteryLevel}%
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5 bg-[#EEF3FC] dark:bg-[#1A253F] border border-[#CFD9EE] dark:border-[#2A3B5E] rounded-3xl p-6 md:p-7">
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="text-[14px] font-semibold text-[#1D2B44] dark:text-[#F1F4FB]">
                  Biểu đồ mức độ tự tin 6 kỹ năng
                </h3>
                <span className="font-mono text-[11px] text-[#6B7D9B] dark:text-[#96A9CD]">
                  Chọn trục để xem
                </span>
              </div>

              <svg
                viewBox="0 0 330 302"
                className="w-full max-w-[330px] mx-auto h-auto select-none"
                role="img"
                aria-label="Biểu đồ radar 6 kỹ năng số quan trọng nhất đã học"
              >
                {[25, 50, 75, 100].map((lvl) => (
                  <polygon
                    key={lvl}
                    points={polygonPoints(lvl)}
                    fill="none"
                    stroke="currentColor"
                    className="text-[#C4D1EB] dark:text-[#33466F]"
                    strokeWidth="1"
                  />
                ))}
                {CORE_SKILLS_LEARNED.map((_, i) => {
                  const [x2, y2] = pointAt(i, 100);
                  return (
                    <line
                      key={i}
                      x1={cx}
                      y1={cy}
                      x2={x2}
                      y2={y2}
                      stroke="currentColor"
                      className="text-[#CFD9EE] dark:text-[#2A3B5E]"
                      strokeWidth="1"
                    />
                  );
                })}
                <polygon
                  points={dataPolygon}
                  fill="#3A64A8"
                  fillOpacity="0.18"
                  stroke="#3A64A8"
                  strokeWidth="2.2"
                />
                {CORE_SKILLS_LEARNED.map((sk, i) => {
                  const [px, py] = pointAt(i, sk.masteryLevel);
                  const [lx, ly] = pointAt(i, 126);
                  const isActive = i === activeSkillIdx;
                  return (
                    <g
                      key={sk.id}
                      onMouseEnter={() => setActiveSkillIdx(i)}
                      onClick={() => setActiveSkillIdx(i)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={px}
                        cy={py}
                        r={isActive ? 6 : 4}
                        fill={isActive ? '#C9962F' : '#FFFFFF'}
                        stroke="#3A64A8"
                        strokeWidth="2"
                      />
                      <text
                        x={lx}
                        y={ly + 4}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight={isActive ? '700' : '500'}
                        fill="currentColor"
                        className={
                          isActive
                            ? 'text-[#1D2B44] dark:text-[#F1F4FB]'
                            : 'text-[#4C5E7D] dark:text-[#AEBCD9]'
                        }
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {sk.shortLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div className="pt-4 mt-2 border-t border-[#CFD9EE] dark:border-[#2A3B5E] text-[13.5px] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#1D2B44] dark:text-[#F1F4FB]">
                    {activeSkill.label}
                  </span>
                  <span className="font-mono text-[12px] font-semibold text-[#3A64A8] dark:text-[#F8DF8C] tabular-nums shrink-0">
                    {activeSkill.masteryLevel}%
                  </span>
                </div>
                <p className="text-[#4C5E7D] dark:text-[#BCC8E1] leading-relaxed">
                  <span className="font-medium text-[#C28A20] dark:text-[#F8DF8C]">
                    Ứng dụng:{' '}
                  </span>
                  {activeSkill.envApplication}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PHẦN 3: Điểm tâm đắc nhất & Thách thức gặp phải */}
      <section
        id="phan-3-tam-dac-thach-thuc"
        className="bg-[#EEF3FC] dark:bg-[#101728] py-16 md:py-22 transition-colors"
      >
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 space-y-14">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#3A64A8] dark:text-[#8CB7F5] mb-2">
              Phần 3 · Nhìn lại quá trình
            </p>
            <h2 className="font-serif italic text-[clamp(1.85rem,3vw,2.45rem)] font-semibold leading-[1.18] text-[#1D2B44] dark:text-[#F1F4FB]">
              Điểm tâm đắc nhất &amp; Thách thức gặp phải
            </h2>
            <p className="mt-3 text-[15px] leading-[1.68] text-[#4C5E7D] dark:text-[#AEBCD9]">
              Những điều mình hài lòng nhất và những khó khăn mình đã từng bước tháo gỡ trong 6
              tuần học.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <div className="bg-[#FFFFFF] dark:bg-[#1A253F] border border-[#CFD9EE] dark:border-[#2A3B5E] rounded-3xl p-7 md:p-8 flex flex-col">
              <div className="pb-5 mb-6 border-b border-[#E3EAF6] dark:border-[#2A3B5E]">
                <div className="font-mono text-[12px] text-[#C28A20] dark:text-[#F8DF8C] font-medium mb-1">
                  Kết quả tích cực
                </div>
                <h3 className="font-serif italic text-[1.5rem] font-semibold text-[#1D2B44] dark:text-[#F1F4FB]">
                  Điểm tâm đắc nhất
                </h3>
              </div>

              <div className="divide-y divide-[#E3EAF6] dark:divide-[#2A3B5E] flex-1">
                {PROUDEST_HIGHLIGHTS.map((item) => (
                  <article key={item.number} className="py-5 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-[12px] font-mono mb-1.5">
                      <span className="text-[#3A64A8] dark:text-[#8CB7F5] font-semibold tabular-nums">
                        {item.number}.
                      </span>
                      <span className="text-[#6B7D9B] dark:text-[#96A9CD]">
                        {item.context}
                      </span>
                    </div>
                    <h4 className="font-serif text-[1.12rem] font-semibold text-[#1D2B44] dark:text-[#F1F4FB] leading-snug">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-[14px] leading-[1.68] text-[#4C5E7D] dark:text-[#BCC8E1]">
                      {item.detail}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="bg-[#FFFFFF] dark:bg-[#1A253F] border border-[#CFD9EE] dark:border-[#2A3B5E] rounded-3xl p-7 md:p-8 flex flex-col">
              <div className="pb-5 mb-6 border-b border-[#E3EAF6] dark:border-[#2A3B5E]">
                <div className="font-mono text-[12px] text-[#B85F75] dark:text-[#F2A6B8] font-medium mb-1">
                  Khó khăn &amp; Cách vượt qua
                </div>
                <h3 className="font-serif italic text-[1.5rem] font-semibold text-[#1D2B44] dark:text-[#F1F4FB]">
                  Thách thức gặp phải
                </h3>
              </div>

              <div className="divide-y divide-[#E3EAF6] dark:divide-[#2A3B5E] flex-1">
                {CHALLENGES_AND_SOLUTIONS.map((item) => (
                  <article key={item.number} className="py-5 first:pt-0 last:pb-0 space-y-2">
                    <div className="font-mono text-[12px] text-[#B85F75] dark:text-[#F2A6B8] font-semibold tabular-nums">
                      Thử thách {item.number}
                    </div>
                    <h4 className="font-serif text-[1.12rem] font-semibold text-[#1D2B44] dark:text-[#F1F4FB] leading-snug">
                      {item.challenge}
                    </h4>
                    <p className="text-[14px] leading-[1.65] text-[#4C5E7D] dark:text-[#BCC8E1]">
                      <span className="font-medium text-[#1D2B44] dark:text-[#F1F4FB]">
                        Cách khắc phục:{' '}
                      </span>
                      {item.howAddressed}
                    </p>
                    <p className="text-[13.5px] leading-[1.6] text-[#3A64A8] dark:text-[#8CB7F5] font-medium">
                      Bài học: {item.lessonLearned}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-[#CFD9EE] dark:border-[#2A3B5E] flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-full text-[#1D2B44] dark:text-[#F1F4FB] bg-[#FFFFFF] dark:bg-[#1A253F] border border-[#CFD9EE] dark:border-[#32456D] hover:border-[#3A64A8] dark:hover:border-[#F8DF8C] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Quay lại 6 bài tập</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('index')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-full text-white dark:text-[#0F1930] bg-[#3A64A8] dark:bg-[#8CB7F5] hover:bg-[#2D508A] dark:hover:bg-[#75A6EE] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <span>Về Trang chủ</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
