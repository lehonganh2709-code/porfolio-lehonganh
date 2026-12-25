import React, { useEffect, useRef, useState } from 'react';
import { Camera, RotateCcw, Trash2, X } from 'lucide-react';
import { DEFAULT_PROFILE, StudentProfile } from '../data/portfolioData';
import {
  AvatarPosition,
  avatarPositionClass,
  compressImageToDataUrl,
} from '../utils/imageResize';

interface ProfileEditModalProps {
  isOpen: boolean;
  profile: StudentProfile;
  onSave: (nextProfile: StudentProfile) => void;
  onClose: () => void;
}

export const ProfileEditModal: React.FC<ProfileEditModalProps> = ({
  isOpen,
  profile,
  onSave,
  onClose,
}) => {
  const [form, setForm] = useState<StudentProfile>(profile);
  const [avatarError, setAvatarError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setForm(profile);
    setAvatarError('');
  }, [profile, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const updateField = (key: keyof StudentProfile, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarError('');
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setForm((prev) => ({
        ...prev,
        avatarUrl: dataUrl,
        avatarPosition: prev.avatarPosition || 'top',
      }));
    } catch (err) {
      setAvatarError(
        err instanceof Error ? err.message : 'Không thể tải ảnh lên.'
      );
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
    onClose();
  };

  const handleReset = () => {
    setForm(DEFAULT_PROFILE);
    setAvatarError('');
  };

  const inputClass =
    'w-full px-3.5 py-2.5 text-sm text-[#1D2B44] dark:text-[#F1F4FB] bg-[#EEF3FC] dark:bg-[#223052] border border-[#CFD9EE] dark:border-[#32456D] rounded-xl focus:border-[#3A64A8] dark:focus:border-[#F8DF8C] focus:bg-[#FFFFFF] dark:focus:bg-[#1A253F] outline-none';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D1426]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FFFFFF] dark:bg-[#1A253F] border border-[#CFD9EE] dark:border-[#2A3B5E] rounded-3xl shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-5 bg-[#FFFFFF] dark:bg-[#1A253F] border-b border-[#CFD9EE] dark:border-[#2A3B5E]">
          <div>
            <h2
              id="profile-modal-title"
              className="font-serif italic text-[1.4rem] font-semibold text-[#1D2B44] dark:text-[#F1F4FB]"
            >
              Cập nhật thông tin cá nhân
            </h2>
            <p className="mt-0.5 text-[13px] text-[#6B7D9B] dark:text-[#96A9CD]">
              Thay đổi được lưu trực tiếp trên trình duyệt của bạn.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-[#4C5E7D] dark:text-[#AEBCD9] hover:bg-[#E4ECFA] dark:hover:bg-[#223052] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-5 border-b border-[#E3EAF6] dark:border-[#2A3B5E]">
            <div className="w-20 h-24 rounded-t-full rounded-b-xl overflow-hidden bg-[#E7EEFC] dark:bg-[#223052] border border-[#CFD9EE] dark:border-[#32456D] flex items-center justify-center shrink-0">
              {form.avatarUrl ? (
                <img
                  src={form.avatarUrl}
                  alt="Xem trước ảnh cá nhân"
                  className={`w-full h-full object-cover ${avatarPositionClass(
                    form.avatarPosition
                  )}`}
                />
              ) : (
                <Camera
                  className="w-6 h-6 text-[#3A64A8] dark:text-[#8CB7F5]"
                  aria-hidden="true"
                />
              )}
            </div>
            <div className="space-y-2 flex-1">
              <div className="text-[13px] font-medium text-[#1D2B44] dark:text-[#F1F4FB]">
                Ảnh chân dung trên Trang chủ
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden"
                  id="modal-avatar-upload"
                />
                <label
                  htmlFor="modal-avatar-upload"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-full bg-[#E4ECFA] dark:bg-[#223052] text-[#1D2B44] dark:text-[#F1F4FB] border border-[#CFD9EE] dark:border-[#32456D] hover:border-[#3A64A8] cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5 text-[#3A64A8] dark:text-[#8CB7F5]" aria-hidden="true" />
                  <span>{form.avatarUrl ? 'Đổi ảnh' : 'Chọn ảnh từ máy'}</span>
                </label>
                {form.avatarUrl && (
                  <>
                    <div className="inline-flex items-center gap-1 p-0.5 bg-[#EEF3FC] dark:bg-[#223052] rounded-full text-[11.5px]">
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
                          onClick={() =>
                            setForm((prev) => ({ ...prev, avatarPosition: opt.id }))
                          }
                          className={`px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
                            (form.avatarPosition || 'top') === opt.id
                              ? 'bg-[#FFFFFF] dark:bg-[#29406E] text-[#1D2B44] dark:text-[#F8DF8C] font-medium shadow-xs'
                              : 'text-[#6B7D9B] dark:text-[#96A9CD]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({ ...prev, avatarUrl: undefined }))
                      }
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#B85F75] dark:text-[#F2A6B8] hover:underline cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Gỡ ảnh</span>
                    </button>
                  </>
                )}
              </div>
              {avatarError ? (
                <p className="text-[12px] text-[#B85F75] dark:text-[#F2A6B8]">
                  {avatarError}
                </p>
              ) : (
                <p className="text-[12px] text-[#6B7D9B] dark:text-[#96A9CD]">
                  Ảnh tự động nén gọn và lưu trực tiếp trong trình duyệt.
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-[13px] font-medium text-[#1D2B44] dark:text-[#F1F4FB]">
                Họ và tên
              </span>
              <input
                type="text"
                required
                value={form.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                className={inputClass}
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-[13px] font-medium text-[#1D2B44] dark:text-[#F1F4FB]">
                Mã số sinh viên (MSSV)
              </span>
              <input
                type="text"
                value={form.studentId}
                onChange={(e) => updateField('studentId', e.target.value)}
                className={`${inputClass} font-mono`}
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-[13px] font-medium text-[#1D2B44] dark:text-[#F1F4FB]">
                Lớp
              </span>
              <input
                type="text"
                value={form.className}
                onChange={(e) => updateField('className', e.target.value)}
                className={inputClass}
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-[13px] font-medium text-[#1D2B44] dark:text-[#F1F4FB]">
                Ngành học
              </span>
              <input
                type="text"
                value={form.major}
                onChange={(e) => updateField('major', e.target.value)}
                className={inputClass}
              />
            </label>
            <label className="block space-y-1.5 sm:col-span-2">
              <span className="text-[13px] font-medium text-[#1D2B44] dark:text-[#F1F4FB]">
                Trường / Khoa
              </span>
              <input
                type="text"
                value={form.university}
                onChange={(e) => updateField('university', e.target.value)}
                className={inputClass}
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-[13px] font-medium text-[#1D2B44] dark:text-[#F1F4FB]">
                Email học tập
              </span>
              <input
                type="email"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                className={inputClass}
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-[13px] font-medium text-[#1D2B44] dark:text-[#F1F4FB]">
                Học kỳ / Niên khóa
              </span>
              <input
                type="text"
                value={form.academicYear}
                onChange={(e) => updateField('academicYear', e.target.value)}
                className={`${inputClass} font-mono`}
              />
            </label>
            <label className="block space-y-1.5 sm:col-span-2">
              <span className="text-[13px] font-medium text-[#1D2B44] dark:text-[#F1F4FB]">
                Tên học phần
              </span>
              <input
                type="text"
                value={form.courseName}
                onChange={(e) => updateField('courseName', e.target.value)}
                className={inputClass}
              />
            </label>
            <label className="block space-y-1.5 sm:col-span-2">
              <span className="text-[13px] font-medium text-[#1D2B44] dark:text-[#F1F4FB]">
                Giới thiệu ngắn (Hero)
              </span>
              <textarea
                rows={3}
                value={form.shortBio}
                onChange={(e) => updateField('shortBio', e.target.value)}
                className={`${inputClass} leading-relaxed resize-y`}
              />
            </label>
            <label className="block space-y-1.5 sm:col-span-2">
              <span className="text-[13px] font-medium text-[#1D2B44] dark:text-[#F1F4FB]">
                Mục tiêu học tập (Trang chủ)
              </span>
              <textarea
                rows={2}
                value={form.learningGoalSummary}
                onChange={(e) => updateField('learningGoalSummary', e.target.value)}
                className={`${inputClass} leading-relaxed resize-y`}
              />
            </label>
            <label className="block space-y-1.5 sm:col-span-2">
              <span className="text-[13px] font-medium text-[#1D2B44] dark:text-[#F1F4FB]">
                Mục tiêu của Portfolio (Trang chủ)
              </span>
              <textarea
                rows={2}
                value={form.portfolioPurposeSummary}
                onChange={(e) => updateField('portfolioPurposeSummary', e.target.value)}
                className={`${inputClass} leading-relaxed resize-y`}
              />
            </label>
          </div>

          <div className="pt-4 border-t border-[#E3EAF6] dark:border-[#2A3B5E] flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-[#4C5E7D] dark:text-[#AEBCD9] hover:text-[#1D2B44] dark:hover:text-[#F1F4FB] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Khôi phục mặc định</span>
            </button>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium rounded-full text-[#1D2B44] dark:text-[#F1F4FB] bg-[#FFFFFF] dark:bg-[#1A253F] border border-[#CFD9EE] dark:border-[#32456D] hover:border-[#3A64A8] transition-colors cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-sm font-medium rounded-full text-white dark:text-[#0F1930] bg-[#3A64A8] dark:bg-[#8CB7F5] hover:bg-[#2D508A] dark:hover:bg-[#75A6EE] transition-colors cursor-pointer"
              >
                Lưu thông tin
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
