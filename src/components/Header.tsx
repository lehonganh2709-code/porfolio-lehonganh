import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageRoute, StudentProfile } from '../data/portfolioData';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  profile: StudentProfile;
  onOpenProfileEditor: () => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'index', label: 'Trang chủ' },
  { id: 'projects', label: 'Dự án' },
  { id: 'conclusion', label: 'Tổng kết' },
];

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  profile,
  onOpenProfileEditor,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleNavClick = (page: PageRoute) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header
      className={`no-print sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
        scrolled
          ? 'bg-[#EEF3FC]/92 dark:bg-[#101728]/92 backdrop-blur-md border-[#CFD9EE] dark:border-[#2A3B5E]'
          : 'bg-[#EEF3FC] dark:bg-[#101728] border-[#CFD9EE]/70 dark:border-[#2A3B5E]/70'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => handleNavClick('index')}
          className="font-serif italic text-[21px] font-semibold tracking-tight text-[#3A64A8] dark:text-[#8CB7F5] whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity cursor-pointer"
        >
          {profile.fullName}
        </button>

        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-8 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#1D2B44] dark:text-[#F1F4FB] border-[#3A64A8] dark:border-[#F8DF8C]'
                    : 'text-[#4C5E7D] dark:text-[#AEBCD9] border-transparent hover:text-[#1D2B44] dark:hover:text-[#F1F4FB]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenProfileEditor}
            className="px-4 py-2 text-sm font-medium rounded-full text-white dark:text-[#0F1930] bg-[#3A64A8] dark:bg-[#8CB7F5] hover:bg-[#2D508A] dark:hover:bg-[#75A6EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Cập nhật hồ sơ
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
          aria-expanded={mobileOpen}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#1D2B44] dark:text-[#F1F4FB] hover:bg-[#DCE7F9] dark:hover:bg-[#1D2A49] transition-colors shrink-0 cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#CFD9EE] dark:border-[#2A3B5E] bg-[#FFFFFF] dark:bg-[#1A253F]">
          <nav
            aria-label="Điều hướng di động"
            className="max-w-[1200px] mx-auto px-6 py-4 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-3 text-left text-base font-medium border-b border-[#DCE4F4] dark:border-[#2A3B5E] transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#3A64A8] dark:text-[#F8DF8C]'
                      : 'text-[#1D2B44] dark:text-[#F1F4FB] hover:text-[#3A64A8]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenProfileEditor();
              }}
              className="mt-3 py-3 px-4 text-center text-sm font-medium rounded-full text-white dark:text-[#0F1930] bg-[#3A64A8] dark:bg-[#8CB7F5] hover:bg-[#2D508A] cursor-pointer"
            >
              Cập nhật hồ sơ
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
