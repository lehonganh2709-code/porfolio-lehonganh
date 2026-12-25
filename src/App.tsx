import { useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_PROFILE,
  EMBEDDED_PRODUCT_FILES,
  PageRoute,
  STORAGE_KEYS,
  StudentProfile,
  WEEKLY_ASSIGNMENTS,
  WeeklyAssignment,
} from './data/portfolioData';
import {
  ProductFile,
  loadAllProductFiles,
  putProductFile,
  removeProductFile,
} from './utils/attachmentStore';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { ProjectsPage } from './components/ProjectsPage';
import { ConclusionPage } from './components/ConclusionPage';
import { AssignmentModal } from './components/AssignmentModal';
import { ProfileEditModal } from './components/ProfileEditModal';
import { FloatingControls } from './components/FloatingControls';

const THEME_STORAGE_KEY = 'fairytale_portfolio_theme_v1';

function parseHashRoute(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'projects' || hash === 'du-an') return 'projects';
  if (hash === 'conclusion' || hash === 'tong-ket') return 'conclusion';
  return 'index';
}

function loadProfile(): StudentProfile {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.profile);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<StudentProfile>;
    const merged = { ...DEFAULT_PROFILE, ...parsed };
    if (merged.shortBio && /sổ giấy da|lá thư niêm phong|Harry Potter/i.test(merged.shortBio)) {
      merged.shortBio = DEFAULT_PROFILE.shortBio;
    }
    if (
      merged.portfolioPurposeSummary &&
      /giấy da|đỏ rượu|Harry Potter/i.test(merged.portfolioPurposeSummary)
    ) {
      merged.portfolioPurposeSummary = DEFAULT_PROFILE.portfolioPurposeSummary;
    }
    if (merged.shortBio && /tệp 1\.4 đến 6\.4/i.test(merged.shortBio)) {
      merged.shortBio = merged.shortBio.replace(
        /tệp 1\.4 đến 6\.4/gi,
        'Bài tập 1 đến Bài tập 6'
      );
    }
    if (
      merged.portfolioPurposeSummary &&
      /tệp 1\.4\s*(?:→|đến)\s*6\.4/i.test(merged.portfolioPurposeSummary)
    ) {
      merged.portfolioPurposeSummary = merged.portfolioPurposeSummary.replace(
        /tệp 1\.4\s*(?:→|đến)\s*6\.4/gi,
        'Bài tập 1 → Bài tập 6'
      );
    }
    if (merged.fullName === 'Lê Minh Anh') {
      merged.fullName = DEFAULT_PROFILE.fullName;
    }
    if (merged.studentId === '24150218') {
      merged.studentId = DEFAULT_PROFILE.studentId;
    }
    if (merged.className === 'KHMT-K24') {
      merged.className = DEFAULT_PROFILE.className;
    }
    if (merged.university === 'Trường ĐH Khoa học Tự nhiên — ĐHQG TP.HCM') {
      merged.university = DEFAULT_PROFILE.university;
    }
    if (merged.location === 'TP. Hồ Chí Minh, Việt Nam') {
      merged.location = DEFAULT_PROFILE.location;
    }
    if (merged.email === 'minhanh.moitruong@edu.vn') {
      merged.email = DEFAULT_PROFILE.email;
    }
    if (!merged.avatarUrl) {
      merged.avatarUrl = DEFAULT_PROFILE.avatarUrl;
      merged.avatarPosition = DEFAULT_PROFILE.avatarPosition;
    }
    return merged;
  } catch {
    return DEFAULT_PROFILE;
  }
}

function loadIsDark(): boolean {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
  } catch {
    // Ignore
  }
  return false;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => parseHashRoute());
  const [profile, setProfile] = useState<StudentProfile>(() => loadProfile());
  const [productFiles, setProductFiles] = useState<Record<string, ProductFile[]>>({});
  const [isDark, setIsDark] = useState<boolean>(() => loadIsDark());
  const [selectedAssignment, setSelectedAssignment] = useState<WeeklyAssignment | null>(null);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  useEffect(() => {
    void loadAllProductFiles().then((loaded) => {
      setProductFiles(loaded);
    });
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore
    }
  }, [isDark]);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile]);

  const handleNavigate = (page: PageRoute) => {
    setCurrentPage(page);
    const nextHash = page === 'index' ? '#/index' : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAssignmentById = (assignmentId: string) => {
    const found = WEEKLY_ASSIGNMENTS.find((item) => item.id === assignmentId);
    if (found) {
      setSelectedAssignment(found);
    }
  };

  const handleAddFiles = (assignmentId: string, newFiles: ProductFile[]) => {
    setProductFiles((prev) => ({
      ...prev,
      [assignmentId]: [...(prev[assignmentId] || []), ...newFiles],
    }));
    for (const file of newFiles) {
      void putProductFile(file);
    }
  };

  const handleRemoveFile = (assignmentId: string, fileId: string) => {
    setProductFiles((prev) => ({
      ...prev,
      [assignmentId]: (prev[assignmentId] || []).filter((f) => f.id !== fileId),
    }));
    void removeProductFile(fileId);
  };

  const handleStepAssignment = (delta: number) => {
    if (!selectedAssignment) return;
    const idx = WEEKLY_ASSIGNMENTS.findIndex((item) => item.id === selectedAssignment.id);
    if (idx === -1) return;
    const nextIdx = (idx + delta + WEEKLY_ASSIGNMENTS.length) % WEEKLY_ASSIGNMENTS.length;
    setSelectedAssignment(WEEKLY_ASSIGNMENTS[nextIdx]);
  };

  const allProductFiles = useMemo(() => {
    const merged: Record<string, ProductFile[]> = {};
    for (const assignment of WEEKLY_ASSIGNMENTS) {
      const id = assignment.id;
      const embedded = EMBEDDED_PRODUCT_FILES[id] || [];
      const local = productFiles[id] || [];
      if (embedded.length > 0 || local.length > 0) {
        merged[id] = [...embedded, ...local];
      }
    }
    return merged;
  }, [productFiles]);

  const attachedCount = useMemo(() => {
    return WEEKLY_ASSIGNMENTS.filter(
      (item) => (allProductFiles[item.id]?.length ?? 0) > 0
    ).length;
  }, [allProductFiles]);

  return (
    <div className="min-h-screen flex flex-col bg-[#EEF3FC] dark:bg-[#101728] text-[#1D2B44] dark:text-[#F1F4FB] transition-colors duration-200">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        profile={profile}
        onOpenProfileEditor={() => setProfileModalOpen(true)}
      />

      <main className="flex-1">
        {currentPage === 'index' && (
          <HomePage
            profile={profile}
            attachedCount={attachedCount}
            onNavigate={handleNavigate}
            onOpenAssignment={handleOpenAssignmentById}
            onUpdateProfile={(partial) =>
              setProfile((prev) => ({ ...prev, ...partial }))
            }
          />
        )}

        {currentPage === 'projects' && (
          <ProjectsPage
            productFiles={allProductFiles}
            onSelectAssignment={setSelectedAssignment}
          />
        )}

        {currentPage === 'conclusion' && (
          <ConclusionPage profile={profile} onNavigate={handleNavigate} />
        )}
      </main>

      <Footer profile={profile} onNavigate={handleNavigate} />

      <FloatingControls
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <AssignmentModal
        assignment={selectedAssignment}
        files={selectedAssignment ? allProductFiles[selectedAssignment.id] || [] : []}
        onAddFiles={handleAddFiles}
        onRemoveFile={handleRemoveFile}
        onSelectPrev={() => handleStepAssignment(-1)}
        onSelectNext={() => handleStepAssignment(1)}
        onClose={() => setSelectedAssignment(null)}
      />

      <ProfileEditModal
        isOpen={profileModalOpen}
        profile={profile}
        onSave={setProfile}
        onClose={() => setProfileModalOpen(false)}
      />
    </div>
  );
}
