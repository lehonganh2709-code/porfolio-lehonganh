import React, { useMemo, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Camera, Trash2 } from 'lucide-react';
import {
  HOME_OVERVIEW_METRICS,
  IMAGES,
  LEARNING_GOALS,
  PORTFOLIO_PURPOSES,
  PageRoute,
  StudentProfile,
  WEEKLY_ASSIGNMENTS,
} from '../data/portfolioData';
import { SafeImage } from './SafeImage';
import {
  CrescentMoon,
  FairyStar,
  LittleCrown,
  RibbonHeart,
  TinySparkle,
} from './DoodleAccents';
import {
  AvatarPosition,
  avatarPositionClass,
  compressImageToDataUrl,
} from '../utils/imageResize';

interface HomePageProps {
  profile: StudentProfile;
  attachedCount: number;
  onNavigate: (page: PageRoute) => void;
  onOpenAssignment: (assignmentId: string) => void;
  onUpdateProfile: (partial: Partial<StudentProfile>) => void;
}

function getVietnameseGreeting(): string {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'Chào buổi sáng, chào mừng bạn ghé thăm';
  if (hour >= 12 && hour < 18) return 'Chào buổi chiều, chào mừng bạn ghé thăm';
  return 'Chào buổi tối, chào mừng bạn ghé thăm';
}

export const HomePage: React.FC<HomePageProps> = ({
  profile,
  attachedCount,
  onNavigate,
  onOpenAssignment,
  onUpdateProfile,
}) => {
  const greeting = useMemo(() => getVietnameseGreeting(), []);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadError, setUploadError] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    setIsUploading(true);
    try {
      const dataUrl = await compressImageToDataUrl(file);
      onUpdateProfile({
        avatarUrl: dataUrl,
        avatarPosition: profile.avatarPosition || 'top',
      });
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : 'Không thể tải ảnh lên.'
      );
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleRemoveAvatar = () => {
    onUpdateProfile({ avatarUrl: undefined });
    setUploadError('');
  };

  const handleCyclePosition = (pos: AvatarPosition) => {
    onUpdateProfile({ avatarPosition: pos });
  };

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="animate-fade-up">
      {/* PHẦN 1: Giới thiệu bản thân + tóm tắt 2 mục tiêu */}
      <section
        id="phan-1-gioi-thieu"
        className="relative overflow-hidden border-b border-[#CFD9EE] dark:border-[#2A3B5E] hero-fairytale-bg"
      >
        <FairyStar
          className="hidden sm:block pointer-events-none absolute top-10 left-[44%] w-6 h-6 animate-twinkle"
          fill="#F8DF8C"
        />
        <TinySparkle
          className="hidden sm:block pointer-events-none absolute top-16 left-[37%] w-4 h-4 animate-twinkle-delay"
          color="#C9962F"
        />
        <LittleCrown
          className="hidden md:block pointer-events-none absolute bottom-14 left-[28%] w-7 h-6 animate-sway"
          fill="#F8DF8C"
        />
        <RibbonHeart
          className="hidden lg:block pointer-events-none absolute top-[44%] right-8 w-6 h-6 animate-float-slow"
          fill="#F5C4D0"
        />
        <CrescentMoon
          className="hidden md:block pointer-events-none absolute top-12 right-[10%] w-7 h-7 animate-sway opacity-80"
          fill="#FCE89B"
        />

        <div className="relative max-w-[1200px] mx-auto px-6 md:px-10 pt-10 pb-14 md:pt-14 md:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-[14px] font-medium text-[#4C5E7D] dark:text-[#AEBCD9] mb-4">
                {greeting}
              </p>

              {/* Personal portrait frame + university line */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-5">
                <div className="relative shrink-0 self-start">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="hidden"
                    id="home-avatar-upload"
                  />
                  <label
                    htmlFor="home-avatar-upload"
                    title={profile.avatarUrl ? 'Nhấn để đổi ảnh cá nhân' : 'Nhấn để thêm ảnh cá nhân'}
                    className="group relative block w-[112px] h-[132px] rounded-t-full rounded-b-[1.35rem] p-1.5 bg-[#FFFFFF] dark:bg-[#1A253F] border border-[#CFD9EE] dark:border-[#364A72] shadow-sm cursor-pointer hover:border-[#3A64A8] dark:hover:border-[#F8DF8C] transition-colors"
                  >
                    {profile.avatarUrl ? (
                      <>
                        <img
                          src={profile.avatarUrl}
                          alt={`Ảnh chân dung của ${profile.fullName}`}
                          className={`w-full h-full object-cover rounded-t-full rounded-b-[1rem] ${avatarPositionClass(
                            profile.avatarPosition
                          )}`}
                        />
                        <span className="no-print absolute inset-1.5 rounded-t-full rounded-b-[1rem] bg-[#101728]/55 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1 text-white text-[11px] font-medium text-center px-1">
                          <Camera className="w-4 h-4" aria-hidden="true" />
                          <span>Đổi ảnh</span>
                        </span>
                      </>
                    ) : (
                      <div className="w-full h-full rounded-t-full rounded-b-[1rem] bg-[#E7EEFC] dark:bg-[#223052] flex flex-col items-center justify-center text-center px-2 gap-1.5 border border-dashed border-[#A6BBE0] dark:border-[#496394] group-hover:bg-[#DCE7F9] dark:group-hover:bg-[#293B66] transition-colors">
                        <Camera
                          className="w-5 h-5 text-[#3A64A8] dark:text-[#8CB7F5]"
                          aria-hidden="true"
                        />
                        <span className="text-[11px] font-medium leading-tight text-[#3A64A8] dark:text-[#8CB7F5]">
                          {isUploading ? 'Đang tải...' : 'Thêm ảnh của bạn'}
                        </span>
                      </div>
                    )}
                  </label>
                  <LittleCrown
                    className="pointer-events-none absolute -top-3.5 right-1 w-6 h-5 rotate-12"
                    fill="#F8DF8C"
                  />
                </div>

                <div className="space-y-1.5">
                  <p className="text-[14px] text-[#324668] dark:text-[#CBD6EC] leading-snug">
                    {profile.university}
                    <br />
                    {profile.faculty} · Ngành {profile.major}
                  </p>
                  <div className="no-print flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[12px]">
                    <label
                      htmlFor="home-avatar-upload"
                      className="font-medium text-[#3A64A8] dark:text-[#8CB7F5] hover:underline cursor-pointer"
                    >
                      {profile.avatarUrl ? 'Đổi ảnh cá nhân' : 'Tải ảnh từ máy'}
                    </label>
                    {profile.avatarUrl && (
                      <>
                        <span aria-hidden="true" className="text-[#A0B1CE]">·</span>
                        <div
                          className="inline-flex items-center gap-1.5"
                          role="group"
                          aria-label="Căn chỉnh vị trí ảnh chân dung"
                        >
                          {(
                            [
                              { id: 'top', label: 'Trên' },
                              { id: 'center', label: 'Giữa' },
                              { id: 'bottom', label: 'Dưới' },
                            ] as { id: AvatarPosition; label: string }[]
                          ).map((opt) => (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => handleCyclePosition(opt.id)}
                              className={`cursor-pointer transition-colors ${
                                (profile.avatarPosition || 'top') === opt.id
                                  ? 'font-semibold text-[#1D2B44] dark:text-[#F8DF8C]'
                                  : 'text-[#6B7D9B] dark:text-[#96A9CD] hover:text-[#1D2B44] dark:hover:text-[#F1F4FB]'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                        <span aria-hidden="true" className="text-[#A0B1CE]">·</span>
                        <button
                          type="button"
                          onClick={handleRemoveAvatar}
                          className="inline-flex items-center gap-1 text-[#B85F75] dark:text-[#F2A6B8] hover:underline cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" aria-hidden="true" />
                          <span>Gỡ ảnh</span>
                        </button>
                      </>
                    )}
                  </div>
                  {uploadError && (
                    <p className="text-[12px] text-[#B85F75] dark:text-[#F2A6B8]">
                      {uploadError}
                    </p>
                  )}
                </div>
              </div>

              <h1 className="font-serif italic text-[clamp(3.1rem,6.2vw,4.9rem)] font-semibold leading-[1.03] tracking-[-0.02em] text-[#3A64A8] dark:text-[#8CB7F5]">
                Digital
                <br />
                Portfolio
              </h1>

              <p className="mt-5 text-[15.5px] leading-[1.7] text-[#4C5E7D] dark:text-[#C1CDE4] max-w-[46ch]">
                {profile.shortBio}
              </p>

              <div className="mt-6 pt-5 border-t border-[#C4D1EB] dark:border-[#2C3E62] flex flex-wrap items-center gap-x-3 gap-y-1 text-[13.5px] text-[#324668] dark:text-[#CBD6EC]">
                <span>
                  Sinh viên:{' '}
                  <strong className="font-semibold text-[#1D2B44] dark:text-[#F1F4FB]">
                    {profile.fullName}
                  </strong>
                </span>
                <span aria-hidden="true" className="text-[#8CA0C2]">·</span>
                <span className="font-mono tabular-nums">MSSV {profile.studentId}</span>
                <span aria-hidden="true" className="text-[#8CA0C2]">·</span>
                <span>{profile.className}</span>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-full text-white dark:text-[#0F1930] bg-[#3A64A8] dark:bg-[#8CB7F5] hover:bg-[#2D508A] dark:hover:bg-[#75A6EE] hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
                >
                  <span>Mở 6 chương bài tập</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('conclusion')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-full text-[#1D2B44] dark:text-[#F1F4FB] bg-[#FFFFFF] dark:bg-[#1A253F] border border-[#CFD9EE] dark:border-[#32456D] hover:border-[#3A64A8] dark:hover:border-[#F8DF8C] hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Đọc phần tổng kết</span>
                </button>
              </div>

              <nav
                aria-label="Mục lục trang chủ"
                className="no-print mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[12.5px] font-medium text-[#6B7D9B] dark:text-[#96A9CD]"
              >
                <button
                  type="button"
                  onClick={() => scrollToSection('phan-1-gioi-thieu')}
                  className="text-[#1D2B44] dark:text-[#F8DF8C] hover:text-[#3A64A8] dark:hover:text-[#8CB7F5] transition-colors cursor-pointer whitespace-nowrap"
                >
                  01. Giới thiệu
                </button>
                <span aria-hidden="true" className="text-[#A0B1CE]">·</span>
                <button
                  type="button"
                  onClick={() => scrollToSection('phan-2-muc-tieu-hoc-tap')}
                  className="hover:text-[#3A64A8] dark:hover:text-[#8CB7F5] transition-colors cursor-pointer whitespace-nowrap"
                >
                  02. Mục tiêu học tập
                </button>
                <span aria-hidden="true" className="text-[#A0B1CE]">·</span>
                <button
                  type="button"
                  onClick={() => scrollToSection('phan-3-muc-tieu-portfolio')}
                  className="hover:text-[#3A64A8] dark:hover:text-[#8CB7F5] transition-colors cursor-pointer whitespace-nowrap"
                >
                  03. Mục tiêu Portfolio
                </button>
              </nav>
            </div>

            <div className="lg:col-span-6 flex items-center justify-center">
              <div className="w-full max-w-[560px] rounded-[2rem] overflow-hidden animate-float-slow bg-[#E7EEFC] border border-[#CFDDF4] dark:border-[#364A72] p-2 shadow-sm">
                <SafeImage
                  src={IMAGES.cinderellaHero}
                  alt="Minh họa cổ tích Lọ Lem gồm chiếc giày thủy tinh trên gối nhung, cỗ xe bí ngô vàng và chú chim xanh đội vương miện cầm đũa phép"
                  fallbackTitle="Digital Portfolio cổ tích Lọ Lem"
                  loading="eager"
                  className="w-full aspect-[4/3] object-cover rounded-[1.6rem]"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
            <article className="bg-[#FFFFFF]/92 dark:bg-[#1A253F]/92 border border-[#CFD9EE] dark:border-[#2A3B5E] rounded-3xl p-6 flex flex-col justify-between hover:border-[#3A64A8]/60 dark:hover:border-[#F8DF8C]/60 transition-colors">
              <div>
                <p className="text-[12.5px] font-mono font-medium text-[#3A64A8] dark:text-[#8CB7F5] mb-1.5">
                  02 · Định hướng cá nhân
                </p>
                <h2 className="font-serif italic text-[1.35rem] font-semibold text-[#1D2B44] dark:text-[#F1F4FB] leading-snug">
                  Mục tiêu học tập
                </h2>
                <p className="mt-2 text-[14px] leading-[1.68] text-[#4C5E7D] dark:text-[#BCC8E1]">
                  {profile.learningGoalSummary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => scrollToSection('phan-2-muc-tieu-hoc-tap')}
                className="no-print mt-4 self-start inline-flex items-center gap-1.5 text-[13px] font-medium text-[#3A64A8] dark:text-[#8CB7F5] hover:opacity-80 cursor-pointer whitespace-nowrap"
              >
                <span>Xem lộ trình 3 chặng</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </article>

            <article className="bg-[#FFFFFF]/92 dark:bg-[#1A253F]/92 border border-[#CFD9EE] dark:border-[#2A3B5E] rounded-3xl p-6 flex flex-col justify-between hover:border-[#C9962F]/70 dark:hover:border-[#F8DF8C]/60 transition-colors">
              <div>
                <p className="text-[12.5px] font-mono font-medium text-[#B8831E] dark:text-[#F8DF8C] mb-1.5">
                  03 · Vai trò hồ sơ
                </p>
                <h2 className="font-serif italic text-[1.35rem] font-semibold text-[#1D2B44] dark:text-[#F1F4FB] leading-snug">
                  Mục tiêu của Portfolio
                </h2>
                <p className="mt-2 text-[14px] leading-[1.68] text-[#4C5E7D] dark:text-[#BCC8E1]">
                  {profile.portfolioPurposeSummary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => scrollToSection('phan-3-muc-tieu-portfolio')}
                className="no-print mt-4 self-start inline-flex items-center gap-1.5 text-[13px] font-medium text-[#B8831E] dark:text-[#F8DF8C] hover:opacity-80 cursor-pointer whitespace-nowrap"
              >
                <span>Xem 4 mục tiêu chi tiết</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </article>
          </div>

          <div className="mt-10 md:mt-12 pt-8 border-t border-[#C4D1EB] dark:border-[#2C3E62] grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
            {HOME_OVERVIEW_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={idx > 0 ? 'lg:border-l lg:border-[#C4D1EB] dark:lg:border-[#2C3E62] lg:pl-8' : ''}
              >
                <div className="flex items-baseline gap-1.5">
                  <span className="font-serif italic text-[2rem] md:text-[2.3rem] font-semibold leading-none text-[#3A64A8] dark:text-[#F8DF8C] tabular-nums">
                    {metric.value}
                  </span>
                  <span className="font-mono text-xs text-[#6B7D9B] dark:text-[#96A9CD] whitespace-nowrap">
                    {metric.unit}
                  </span>
                </div>
                <p className="mt-2 text-[13px] text-[#4C5E7D] dark:text-[#AEBCD9] leading-snug">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHẦN 2: Mục tiêu học tập & Định hướng phát triển cá nhân */}
      <section
        id="phan-2-muc-tieu-hoc-tap"
        className="border-b border-[#CFD9EE] dark:border-[#2A3B5E] bg-[#FFFFFF] dark:bg-[#151F36] py-16 md:py-22 transition-colors"
      >
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <p className="text-[13px] font-medium text-[#3A64A8] dark:text-[#8CB7F5] mb-1.5">
                  Phần 2 · Lộ trình cá nhân
                </p>
                <h2 className="font-serif italic text-[clamp(1.85rem,3vw,2.45rem)] font-semibold leading-[1.18] text-[#1D2B44] dark:text-[#F1F4FB]">
                  Mục tiêu học tập &amp; Định hướng phát triển
                </h2>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#4C5E7D] dark:text-[#AEBCD9]">
                  {profile.learningGoalSummary}
                </p>
              </div>

              <div className="rounded-3xl overflow-hidden bg-[#E7EEFC] border border-[#CFDDF4] dark:border-[#364A72] p-2">
                <SafeImage
                  src={IMAGES.cinderellaStudy}
                  alt="Minh họa cuốn sổ cổ tích, bút lông vũ, đồng hồ bỏ túi vàng và chú chim xanh nhỏ"
                  fallbackTitle="Mục tiêu học tập cổ tích"
                  className="w-full aspect-[4/3] object-cover rounded-2xl"
                />
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#DCE4F4] dark:divide-[#2A3B5E]">
              {LEARNING_GOALS.map((goal, idx) => {
                const accentClass =
                  idx === 0
                    ? 'text-[#3A64A8] dark:text-[#8CB7F5]'
                    : idx === 1
                      ? 'text-[#C28A20] dark:text-[#F8DF8C]'
                      : 'text-[#B85F75] dark:text-[#F2A6B8]';
                return (
                  <article key={goal.number} className="py-7 first:pt-0 last:pb-0 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] font-mono">
                      <span className={`font-semibold tabular-nums ${accentClass}`}>
                        {goal.chapterLabel}
                      </span>
                      <span className="text-[#6B7D9B] dark:text-[#96A9CD]">
                        {goal.timeframe}
                      </span>
                    </div>
                    <h3 className="font-serif text-[1.28rem] font-semibold text-[#1D2B44] dark:text-[#F1F4FB] leading-snug">
                      {goal.title}
                    </h3>
                    <p className="text-[14.5px] leading-[1.7] text-[#4C5E7D] dark:text-[#BCC8E1]">
                      {goal.description}
                    </p>
                    <p className={`text-[13px] font-medium ${accentClass}`}>
                      Hướng tới: {goal.indicator}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* PHẦN 3: Mục tiêu của Portfolio + Mục lục nhanh */}
      <section
        id="phan-3-muc-tieu-portfolio"
        className="relative bg-[#EEF3FC] dark:bg-[#101728] py-16 md:py-22 transition-colors"
      >
        <FairyStar
          className="hidden lg:block pointer-events-none absolute top-14 right-14 w-7 h-7 animate-twinkle"
          fill="#F8DF8C"
        />

        <div className="max-w-[1200px] mx-auto px-6 md:px-10 space-y-14">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#3A64A8] dark:text-[#8CB7F5] mb-1.5">
              Phần 3 · Vai trò hồ sơ
            </p>
            <h2 className="font-serif italic text-[clamp(1.85rem,3vw,2.45rem)] font-semibold leading-[1.18] text-[#1D2B44] dark:text-[#F1F4FB]">
              Mục tiêu của Portfolio
            </h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#4C5E7D] dark:text-[#AEBCD9]">
              {profile.portfolioPurposeSummary}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PORTFOLIO_PURPOSES.map((item, idx) => {
              const pastelTint =
                idx === 0
                  ? 'bg-[#DCE7F9] dark:bg-[#22345A] text-[#3A64A8] dark:text-[#8CB7F5]'
                  : idx === 1
                    ? 'bg-[#FDF3D5] dark:bg-[#3A321F] text-[#B8831E] dark:text-[#F8DF8C]'
                    : idx === 2
                      ? 'bg-[#FCE8EE] dark:bg-[#3D2531] text-[#B85F75] dark:text-[#F2A6B8]'
                      : 'bg-[#DFF0FA] dark:bg-[#1E3548] text-[#3E7AA3] dark:text-[#89C7EC]';

              return (
                <div
                  key={item.number}
                  className="bg-[#FFFFFF] dark:bg-[#1A253F] border border-[#CFD9EE] dark:border-[#2A3B5E] rounded-3xl p-7 flex flex-col justify-between hover:-translate-y-1 transition-transform duration-200"
                >
                  <div>
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-full font-mono text-[13px] font-semibold tabular-nums mb-4 ${pastelTint}`}
                    >
                      {item.number}
                    </span>
                    <h3 className="font-serif text-[1.22rem] font-semibold text-[#1D2B44] dark:text-[#F1F4FB] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#4C5E7D] dark:text-[#BCC8E1]">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#E3EAF6] dark:border-[#2A3B5E] text-[12.5px] font-mono text-[#6B7D9B] dark:text-[#96A9CD]">
                    {item.evidenceNote}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-8 border-t border-[#CFD9EE] dark:border-[#2A3B5E]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <h3 className="font-serif italic text-[1.55rem] font-semibold text-[#1D2B44] dark:text-[#F1F4FB]">
                  Mục lục nhanh 6 bài tập / 6 chương
                </h3>
                <p className="mt-1 text-[13.5px] text-[#6B7D9B] dark:text-[#96A9CD]">
                  Nhấn vào từng bài để xem tóm tắt &amp; đính kèm sản phẩm · Đã đính kèm:{' '}
                  <span className="font-mono font-semibold text-[#3A64A8] dark:text-[#F8DF8C] tabular-nums">
                    {attachedCount}/6
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3A64A8] dark:text-[#8CB7F5] hover:opacity-80 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Mở trang Dự án đầy đủ</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="bg-[#FFFFFF] dark:bg-[#1A253F] border border-[#CFD9EE] dark:border-[#2A3B5E] rounded-3xl divide-y divide-[#E0E7F5] dark:divide-[#2A3B5E] overflow-hidden">
              {WEEKLY_ASSIGNMENTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenAssignment(item.id)}
                  className="w-full text-left px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6 hover:bg-[#F3F7FD] dark:hover:bg-[#223052] transition-colors cursor-pointer group"
                >
                  <div className="flex flex-wrap sm:flex-nowrap items-baseline gap-x-3 gap-y-0.5 min-w-0">
                    <span className="font-mono text-[12.5px] font-semibold text-[#3A64A8] dark:text-[#F8DF8C] tabular-nums shrink-0">
                      Bài {item.index}
                    </span>
                    <span className="font-medium text-[15px] text-[#1D2B44] dark:text-[#F1F4FB] group-hover:text-[#3A64A8] dark:group-hover:text-[#8CB7F5] transition-colors truncate">
                      {item.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-[12.5px] font-mono text-[#6B7D9B] dark:text-[#96A9CD] shrink-0 tabular-nums">
                    <span>
                      {item.weekLabel} · {item.fileCode}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#3A64A8] dark:text-[#8CB7F5]" aria-hidden="true" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
