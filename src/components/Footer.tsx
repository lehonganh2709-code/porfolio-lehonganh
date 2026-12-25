import React from 'react';
import { PageRoute, StudentProfile } from '../data/portfolioData';

interface FooterProps {
  profile: StudentProfile;
  onNavigate: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ profile, onNavigate }) => {
  return (
    <footer className="bg-[#FFFFFF] dark:bg-[#151F36] border-t border-[#CFD9EE] dark:border-[#2A3B5E] py-12 transition-colors">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-[#CFD9EE] dark:border-[#2A3B5E]">
          <div className="space-y-1.5 max-w-md">
            <span className="font-serif italic text-xl font-semibold text-[#3A64A8] dark:text-[#8CB7F5]">
              {profile.fullName}
            </span>
            <p className="text-[13px] text-[#4C5E7D] dark:text-[#AEBCD9] leading-relaxed">
              Digital Portfolio · {profile.courseName}
            </p>
            <p className="text-[12.5px] font-mono text-[#6B7D9B] dark:text-[#8FA2C7] tabular-nums">
              MSSV: {profile.studentId} · Lớp: {profile.className} · {profile.academicYear}
            </p>
          </div>

          <nav
            aria-label="Liên kết chân trang"
            className="flex flex-wrap items-center gap-x-7 gap-y-2 text-sm font-medium text-[#4C5E7D] dark:text-[#AEBCD9]"
          >
            <button
              type="button"
              onClick={() => onNavigate('index')}
              className="hover:text-[#3A64A8] dark:hover:text-[#F8DF8C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Trang chủ
            </button>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="hover:text-[#3A64A8] dark:hover:text-[#F8DF8C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Dự án (6 bài)
            </button>
            <button
              type="button"
              onClick={() => onNavigate('conclusion')}
              className="hover:text-[#3A64A8] dark:hover:text-[#F8DF8C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Tổng kết
            </button>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12.5px] text-[#6B7D9B] dark:text-[#8FA2C7]">
          <div>
            {profile.university} · {profile.location}
          </div>
          <div className="font-mono">{profile.email}</div>
        </div>
      </div>
    </footer>
  );
};
