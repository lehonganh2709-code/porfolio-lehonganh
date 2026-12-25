import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  FileText,
  Image as ImageIcon,
  Paperclip,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { WeeklyAssignment } from '../data/portfolioData';
import {
  MAX_SINGLE_FILE_BYTES,
  ProductFile,
  dataUrlToBlobUrl,
  formatFileSize,
  isImageFile,
  isPdfFile,
  readFileAsDataUrl,
} from '../utils/attachmentStore';

interface AssignmentModalProps {
  assignment: WeeklyAssignment | null;
  files: ProductFile[];
  onAddFiles: (assignmentId: string, newFiles: ProductFile[]) => void;
  onRemoveFile: (assignmentId: string, fileId: string) => void;
  onSelectPrev: () => void;
  onSelectNext: () => void;
  onClose: () => void;
}

export const AssignmentModal: React.FC<AssignmentModalProps> = ({
  assignment,
  files,
  onAddFiles,
  onRemoveFile,
  onSelectPrev,
  onSelectNext,
  onClose,
}) => {
  const [uploadError, setUploadError] = useState('');
  const [isReading, setIsReading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [previewFile, setPreviewFile] = useState<ProductFile | null>(null);
  const [previewBlobUrl, setPreviewBlobUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setUploadError('');
    setPreviewFile(null);
  }, [assignment]);

  useEffect(() => {
    if (!previewFile) {
      setPreviewBlobUrl(null);
      return;
    }
    if (isPdfFile(previewFile)) {
      const url = dataUrlToBlobUrl(previewFile.dataUrl);
      setPreviewBlobUrl(url);
      return () => {
        if (url.startsWith('blob:')) URL.revokeObjectURL(url);
      };
    }
    setPreviewBlobUrl(previewFile.dataUrl);
    return undefined;
  }, [previewFile]);

  useEffect(() => {
    if (!assignment) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (previewFile) {
          setPreviewFile(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [assignment, previewFile, onClose]);

  if (!assignment) return null;

  const processSelectedFiles = async (fileList: FileList | File[]) => {
    const incoming = Array.from(fileList);
    if (incoming.length === 0) return;

    setUploadError('');
    setIsReading(true);
    const added: ProductFile[] = [];
    const skippedTooBig: string[] = [];

    try {
      for (const file of incoming) {
        if (file.size > MAX_SINGLE_FILE_BYTES) {
          skippedTooBig.push(file.name);
          continue;
        }
        const dataUrl = await readFileAsDataUrl(file);
        added.push({
          id: `${assignment.id}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          assignmentId: assignment.id,
          name: file.name,
          size: file.size,
          mimeType: file.type || 'application/octet-stream',
          dataUrl,
          addedAt: new Date().toLocaleDateString('vi-VN'),
        });
      }

      if (added.length > 0) {
        onAddFiles(assignment.id, added);
      }
      if (skippedTooBig.length > 0) {
        setUploadError(
          `Tệp vượt quá 12 MB nên chưa được thêm: ${skippedTooBig.join(', ')}`
        );
      }
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : 'Không thể đọc tệp đã chọn.'
      );
    } finally {
      setIsReading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      void processSelectedFiles(e.target.files);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      void processSelectedFiles(e.dataTransfer.files);
    }
  };

  const handleDownload = (file: ProductFile) => {
    const url = dataUrlToBlobUrl(file.dataUrl);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    if (url.startsWith('blob:')) {
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D1426]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="assignment-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FFFFFF] dark:bg-[#1A253F] border border-[#CFD9EE] dark:border-[#2A3B5E] rounded-3xl shadow-xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-5 bg-[#FFFFFF] dark:bg-[#1A253F] border-b border-[#CFD9EE] dark:border-[#2A3B5E]">
          <div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] text-[#6B7D9B] dark:text-[#96A9CD] mb-1.5">
              <span className="font-mono font-semibold text-[#3A64A8] dark:text-[#F8DF8C] tabular-nums">
                {assignment.chapterLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span>{assignment.weekLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{assignment.fileCode}</span>
            </div>
            <h2
              id="assignment-modal-title"
              className="font-serif italic text-[1.45rem] md:text-[1.7rem] font-semibold text-[#1D2B44] dark:text-[#F1F4FB] leading-snug"
            >
              {assignment.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ chi tiết"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-[#4C5E7D] dark:text-[#AEBCD9] hover:bg-[#E4ECFA] dark:hover:bg-[#223052] hover:text-[#1D2B44] dark:hover:text-[#F1F4FB] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 md:p-8 space-y-8">
          <section className="space-y-4">
            <h3 className="font-serif italic text-[1.25rem] font-semibold text-[#1D2B44] dark:text-[#F1F4FB]">
              Tóm tắt quá trình thực hiện
            </h3>

            {assignment.presentationSections && assignment.presentationSections.length > 0 ? (
              <div className="divide-y divide-[#E3EAF6] dark:divide-[#2A3B5E] border border-[#CFD9EE] dark:border-[#2A3B5E] rounded-2xl overflow-hidden bg-[#FAFBFD] dark:bg-[#162038]">
                {assignment.presentationSections.map((sec, idx) => (
                  <div key={`${sec.heading}-${idx}`} className="p-5 space-y-2">
                    <h4 className="font-serif text-[1.08rem] font-semibold text-[#3A64A8] dark:text-[#F8DF8C]">
                      {sec.number ? `${sec.number}. ${sec.heading}` : sec.heading}
                    </h4>
                    {sec.description && (
                      <p className="text-[14.5px] leading-[1.68] text-[#1D2B44] dark:text-[#E5ECFA]">
                        {sec.description}
                      </p>
                    )}
                    {sec.items && sec.items.length > 0 && (
                      <ul className="space-y-1.5 text-[14.5px] leading-[1.65] text-[#1D2B44] dark:text-[#E5ECFA]">
                        {sec.items.map((bullet) => (
                          <li key={bullet} className="flex gap-2.5">
                            <span
                              aria-hidden="true"
                              className="font-mono text-[#3A64A8] dark:text-[#F8DF8C] shrink-0"
                            >
                              -
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="border border-[#CFD9EE] dark:border-[#2A3B5E] rounded-2xl overflow-hidden bg-[#FAFBFD] dark:bg-[#162038] divide-y divide-[#E3EAF6] dark:divide-[#2A3B5E]">
                <div className="p-5 space-y-1.5">
                  <p className="text-[14.5px] leading-[1.7] text-[#1D2B44] dark:text-[#E5ECFA]">
                    {assignment.summary}
                  </p>
                </div>
                <div className="p-5 space-y-2">
                  <h4 className="font-serif text-[1.05rem] font-semibold text-[#3A64A8] dark:text-[#F8DF8C]">
                    Các bước thực hiện chính
                  </h4>
                  <ul className="space-y-1.5 text-[14px] leading-[1.65] text-[#1D2B44] dark:text-[#E5ECFA]">
                    {assignment.sampleRows.map((row) => (
                      <li key={row.item} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="font-mono text-[#3A64A8] dark:text-[#F8DF8C] shrink-0"
                        >
                          -
                        </span>
                        <span>
                          <strong className="font-semibold">{row.item}:</strong> {row.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-5 space-y-1.5">
                  <h4 className="font-serif text-[1.05rem] font-semibold text-[#3A64A8] dark:text-[#F8DF8C]">
                    Kết quả &amp; bài học
                  </h4>
                  <p className="text-[14px] leading-[1.68] text-[#1D2B44] dark:text-[#E5ECFA]">
                    {assignment.keyTakeaway}
                  </p>
                </div>
              </div>
            )}
          </section>

          <section className="pt-6 border-t border-[#E3EAF6] dark:border-[#2A3B5E] space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif italic text-[1.25rem] font-semibold text-[#1D2B44] dark:text-[#F1F4FB]">
                Đính kèm sản phẩm (PDF, hình ảnh, ...)
              </h3>
              <span className="font-mono text-[12px] text-[#6B7D9B] dark:text-[#96A9CD] tabular-nums">
                {files.length} tệp đã đính kèm
              </span>
            </div>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`rounded-2xl border border-dashed p-6 text-center transition-colors ${
                isDragging
                  ? 'border-[#3A64A8] dark:border-[#F8DF8C] bg-[#DCE7F9]/70 dark:bg-[#22345A]'
                  : 'border-[#A6BBE0] dark:border-[#3D527C] bg-[#F3F7FD] dark:bg-[#162038]'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".pdf,image/*,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.zip"
                onChange={handleFileInput}
                className="hidden"
                id={`product-upload-${assignment.id}`}
              />
              <Upload
                className="w-6 h-6 mx-auto text-[#3A64A8] dark:text-[#8CB7F5] mb-2"
                aria-hidden="true"
              />
              <p className="text-[14px] font-medium text-[#1D2B44] dark:text-[#F1F4FB]">
                Kéo thả tệp vào đây hoặc{' '}
                <label
                  htmlFor={`product-upload-${assignment.id}`}
                  className="text-[#3A64A8] dark:text-[#F8DF8C] underline underline-offset-2 cursor-pointer"
                >
                  chọn từ máy tính
                </label>
              </p>
              <p className="mt-1 text-[12.5px] text-[#6B7D9B] dark:text-[#96A9CD]">
                {isReading
                  ? 'Đang tải và lưu tệp...'
                  : 'Hỗ trợ PDF, hình ảnh (PNG, JPG, WebP), Word, PowerPoint… · Tối đa 12 MB/tệp'}
              </p>
              {uploadError && (
                <p className="mt-2 text-[12.5px] font-medium text-[#B85F75] dark:text-[#F2A6B8]">
                  {uploadError}
                </p>
              )}
            </div>

            {files.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {files.map((file) => {
                  const isImg = isImageFile(file);
                  const isPdf = isPdfFile(file);
                  return (
                    <div
                      key={file.id}
                      className="rounded-2xl border border-[#CFD9EE] dark:border-[#2A3B5E] bg-[#FFFFFF] dark:bg-[#162038] overflow-hidden flex flex-col"
                    >
                      {isImg ? (
                        <button
                          type="button"
                          onClick={() => setPreviewFile(file)}
                          className="block w-full aspect-[16/10] bg-[#E7EEFC] dark:bg-[#223052] overflow-hidden cursor-pointer group"
                          title="Nhấn để xem ảnh lớn"
                        >
                          <img
                            src={file.dataUrl}
                            alt={file.name}
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform"
                          />
                        </button>
                      ) : (
                        <div className="flex items-center gap-3 p-4 bg-[#EEF3FC] dark:bg-[#223052]">
                          <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] dark:bg-[#1A253F] border border-[#CFD9EE] dark:border-[#32456D] flex items-center justify-center shrink-0">
                            {isPdf ? (
                              <FileText
                                className="w-5 h-5 text-[#B85F75] dark:text-[#F2A6B8]"
                                aria-hidden="true"
                              />
                            ) : (
                              <Paperclip
                                className="w-5 h-5 text-[#3A64A8] dark:text-[#8CB7F5]"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="text-[12px] font-mono uppercase text-[#6B7D9B] dark:text-[#96A9CD]">
                              {isPdf ? 'Tệp PDF' : 'Tài liệu đính kèm'}
                            </p>
                            <p className="text-[12.5px] font-mono text-[#4C5E7D] dark:text-[#CBD6EC] tabular-nums">
                              {formatFileSize(file.size)}
                            </p>
                          </div>
                        </div>
                      )}

                      <div className="p-3.5 flex flex-col gap-2.5 flex-1 justify-between">
                        <div className="flex items-start gap-2 min-w-0">
                          {isImg && (
                            <ImageIcon
                              className="w-4 h-4 text-[#3A64A8] dark:text-[#8CB7F5] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          )}
                          <div className="min-w-0">
                            <p
                              className="text-[13.5px] font-medium text-[#1D2B44] dark:text-[#F1F4FB] truncate"
                              title={file.name}
                            >
                              {file.name}
                            </p>
                            {isImg && (
                              <p className="text-[11.5px] font-mono text-[#6B7D9B] dark:text-[#96A9CD] tabular-nums">
                                {formatFileSize(file.size)} · {file.addedAt}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E3EAF6] dark:border-[#2A3B5E] text-[12.5px]">
                          <div className="flex items-center gap-3">
                            {(isImg || isPdf) && (
                              <button
                                type="button"
                                onClick={() => setPreviewFile(file)}
                                className="inline-flex items-center gap-1 font-medium text-[#3A64A8] dark:text-[#8CB7F5] hover:underline cursor-pointer"
                              >
                                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Xem</span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleDownload(file)}
                              className="inline-flex items-center gap-1 font-medium text-[#4C5E7D] dark:text-[#CBD6EC] hover:text-[#1D2B44] dark:hover:text-[#F8DF8C] cursor-pointer"
                            >
                              <Download className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Tải về</span>
                            </button>
                          </div>

                          {file.builtIn ? (
                            <span className="text-[12px] text-[#6B7D9B] dark:text-[#96A9CD]">
                              Đã nhúng sẵn
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onRemoveFile(assignment.id, file.id)}
                              className="inline-flex items-center gap-1 text-[#B85F75] dark:text-[#F2A6B8] hover:underline cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Xóa</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>

        <div className="px-6 py-4 bg-[#EEF3FC] dark:bg-[#223052] border-t border-[#CFD9EE] dark:border-[#2A3B5E] flex items-center justify-between gap-4 text-sm font-medium">
          <button
            type="button"
            onClick={onSelectPrev}
            className="inline-flex items-center gap-1.5 text-[#4C5E7D] dark:text-[#CBD6EC] hover:text-[#3A64A8] dark:hover:text-[#F8DF8C] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>Chương trước</span>
          </button>
          <span className="font-mono text-[12px] text-[#6B7D9B] dark:text-[#96A9CD] tabular-nums">
            {assignment.index} / 06
          </span>
          <button
            type="button"
            onClick={onSelectNext}
            className="inline-flex items-center gap-1.5 text-[#4C5E7D] dark:text-[#CBD6EC] hover:text-[#3A64A8] dark:hover:text-[#F8DF8C] transition-colors cursor-pointer"
          >
            <span>Chương tiếp theo</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {previewFile && previewBlobUrl && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#0B1020]/80 backdrop-blur-[2px]"
          onClick={(e) => {
            e.stopPropagation();
            setPreviewFile(null);
          }}
        >
          <div
            className="w-full max-w-4xl max-h-[90vh] bg-[#FFFFFF] dark:bg-[#1A253F] border border-[#CFD9EE] dark:border-[#2A3B5E] rounded-3xl overflow-hidden flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#CFD9EE] dark:border-[#2A3B5E]">
              <p className="text-[14px] font-medium text-[#1D2B44] dark:text-[#F1F4FB] truncate">
                {previewFile.name}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleDownload(previewFile)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full bg-[#EEF3FC] dark:bg-[#223052] text-[#1D2B44] dark:text-[#F1F4FB] hover:bg-[#DCE7F9] dark:hover:bg-[#293B66] cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Tải về</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewFile(null)}
                  aria-label="Đóng bản xem trước"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full text-[#4C5E7D] dark:text-[#AEBCD9] hover:bg-[#E4ECFA] dark:hover:bg-[#223052] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto bg-[#EEF3FC] dark:bg-[#101728] flex items-center justify-center p-3 min-h-[360px]">
              {isImageFile(previewFile) ? (
                <img
                  src={previewBlobUrl}
                  alt={previewFile.name}
                  className="max-w-full max-h-[75vh] object-contain rounded-xl"
                />
              ) : (
                <iframe
                  src={previewBlobUrl}
                  title={previewFile.name}
                  className="w-full h-[75vh] rounded-xl bg-white"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
