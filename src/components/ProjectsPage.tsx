import React, { useState } from 'react';
import { ArrowUpRight, Paperclip } from 'lucide-react';
import {
  ASSIGNMENT_FILTERS,
  AssignmentCategory,
  WEEKLY_ASSIGNMENTS,
  WeeklyAssignment,
} from '../data/portfolioData';
import { ProductFile } from '../utils/attachmentStore';
import { SafeImage } from './SafeImage';
import { FairyStar, TinySparkle } from './DoodleAccents';

interface ProjectsPageProps {
  productFiles: Record<string, ProductFile[]>;
  onSelectAssignment: (assignment: WeeklyAssignment) => void;
}

const RoyalCollabSchematic: React.FC = () => (
  <div className="w-full h-full bg-[#E7EEFC] flex flex-col justify-between p-6 text-[#1D2B44]">
    <div className="flex items-center justify-between text-[11px] font-mono text-[#4C5E7D]">
      <span>Hợp tác trên một bản thảo chung</span>
      <span className="tabular-nums">Bài tập 4</span>
    </div>
    <svg viewBox="0 0 360 156" className="w-full h-auto my-2" aria-hidden="true">
      <rect x="116" y="34" width="128" height="86" rx="14" fill="#FFFFFF" stroke="#363B52" strokeWidth="1.5" />
      <rect x="132" y="51" width="60" height="7" rx="3.5" fill="#3A64A8" />
      <rect x="132" y="66" width="96" height="4.5" rx="2" fill="#DCE7F9" />
      <rect x="132" y="77" width="84" height="4.5" rx="2" fill="#DCE7F9" />
      <rect x="132" y="88" width="92" height="4.5" rx="2" fill="#FCE8EE" />
      <text x="180" y="109" textAnchor="middle" fontSize="9" fill="#4C5E7D" fontFamily="JetBrains Mono, monospace">
        Bản thảo chung · v3
      </text>

      <path d="M180 14 L182 20 L188 22 L182 24 L180 30 L178 24 L172 22 L178 20 Z" fill="#F8DF8C" stroke="#363B52" strokeWidth="1" />

      <line x1="66" y1="46" x2="116" y2="62" stroke="#4A88B3" strokeWidth="1.4" strokeDasharray="3 2" />
      <line x1="66" y1="110" x2="116" y2="94" stroke="#C76E84" strokeWidth="1.4" strokeDasharray="3 2" />
      <line x1="294" y1="46" x2="244" y2="62" stroke="#3A64A8" strokeWidth="1.4" strokeDasharray="3 2" />
      <line x1="294" y1="110" x2="244" y2="94" stroke="#C9962F" strokeWidth="1.4" strokeDasharray="3 2" />

      {[
        { x: 42, y: 44, label: 'Ý tưởng', fill: '#DFF0FA' },
        { x: 42, y: 112, label: 'Soạn thảo', fill: '#FCE8EE' },
        { x: 318, y: 44, label: 'Biên tập', fill: '#DCE7F9' },
        { x: 318, y: 112, label: 'GVHD', fill: '#FDF3D5' },
      ].map((node) => (
        <g key={node.label}>
          <circle cx={node.x} cy={node.y} r="21" fill={node.fill} stroke="#363B52" strokeWidth="1.4" />
          <text
            x={node.x}
            y={node.y + 3.5}
            textAnchor="middle"
            fontSize="7.4"
            fontWeight="600"
            fill="#1D2B44"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {node.label}
          </text>
        </g>
      ))}
    </svg>
    <div className="text-[11px] font-mono text-[#6B7D9B]">
      Phân quyền rõ · Đồng bộ từng phiên bản
    </div>
  </div>
);

const StoryContentSchematic: React.FC = () => (
  <div className="w-full h-full bg-[#E7EEFC] flex flex-col justify-between p-6 text-[#1D2B44]">
    <div className="flex items-center justify-between text-[11px] font-mono text-[#4C5E7D]">
      <span>Bảng phối màu &amp; bố cục kể chuyện</span>
      <span className="tabular-nums">Bài tập 5</span>
    </div>
    <svg viewBox="0 0 360 156" className="w-full h-auto my-2" aria-hidden="true">
      <rect x="26" y="20" width="308" height="114" rx="16" fill="#FFFFFF" stroke="#363B52" strokeWidth="1.5" />
      <rect x="44" y="36" width="96" height="82" rx="10" fill="#E4ECFA" stroke="#B4C4E3" strokeWidth="1.2" />
      <path d="M92 50 L96 63 L109 67 L96 71 L92 84 L88 71 L75 67 L88 63 Z" fill="#F8DF8C" stroke="#363B52" strokeWidth="1.3" />
      <rect x="64" y="94" width="56" height="6" rx="3" fill="#3A64A8" />
      <rect x="72" y="105" width="40" height="4" rx="2" fill="#9BB7E6" />

      <rect x="160" y="38" width="112" height="10" rx="5" fill="#3A64A8" />
      <rect x="160" y="56" width="150" height="5" rx="2.5" fill="#CFD9EE" />
      <rect x="160" y="67" width="132" height="5" rx="2.5" fill="#CFD9EE" />

      {[
        { x: 160, fill: '#DCE7F9' },
        { x: 196, fill: '#3A64A8' },
        { x: 232, fill: '#FDF3D5' },
        { x: 268, fill: '#FCE8EE' },
      ].map((sw) => (
        <rect
          key={sw.x}
          x={sw.x}
          y="88"
          width="28"
          height="28"
          rx="8"
          fill={sw.fill}
          stroke="#363B52"
          strokeWidth="1.3"
        />
      ))}

      <path
        d="M322 46 C322 46 314 40 314 35 C314 32 316.5 30 319 30 C320.5 30 321.5 31 322 32 C322.5 31 323.5 30 325 30 C327.5 30 330 32 330 35 C330 40 322 46 322 46 Z"
        fill="#F5C4D0"
        stroke="#363B52"
        strokeWidth="1.2"
      />
    </svg>
    <div className="text-[11px] font-mono text-[#6B7D9B]">
      Hài hòa sắc độ · Chữ rõ · Chạm cảm xúc
    </div>
  </div>
);

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  productFiles,
  onSelectAssignment,
}) => {
  const [activeFilter, setActiveFilter] = useState<AssignmentCategory>('all');

  const filtered =
    activeFilter === 'all'
      ? WEEKLY_ASSIGNMENTS
      : WEEKLY_ASSIGNMENTS.filter((item) => item.category === activeFilter);

  const attachedCount = WEEKLY_ASSIGNMENTS.filter(
    (item) => (productFiles[item.id]?.length ?? 0) > 0
  ).length;

  return (
    <section className="relative bg-[#EEF3FC] dark:bg-[#101728] min-h-[calc(100vh-4rem)] py-14 md:py-20 animate-fade-up transition-colors">
      <FairyStar
        className="hidden lg:block pointer-events-none absolute top-14 right-16 w-6 h-6 animate-twinkle"
        fill="#F8DF8C"
      />
      <TinySparkle
        className="hidden lg:block pointer-events-none absolute top-24 right-28 w-4 h-4 animate-twinkle-delay"
        color="#C9962F"
      />

      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#CFD9EE] dark:border-[#2A3B5E]">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#3A64A8] dark:text-[#8CB7F5] mb-2">
              Trang Dự án · Tổng hợp 6 bài tập / 6 chương
            </p>
            <h1 className="font-serif italic text-[clamp(2.1rem,3.6vw,3rem)] font-semibold leading-[1.14] text-[#3A64A8] dark:text-[#8CB7F5]">
              Bài tập 1 → Bài tập 6
            </h1>
            <p className="mt-3 text-[15.5px] leading-[1.68] text-[#4C5E7D] dark:text-[#AEBCD9]">
              Mỗi bài tập gồm phần tóm tắt quá trình thực hiện và khu vực đính kèm trực tiếp sản
              phẩm của mình (file PDF, hình ảnh, tài liệu…).
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
            <div className="text-[13px] text-[#4C5E7D] dark:text-[#AEBCD9] font-mono tabular-nums">
              Đã đính kèm sản phẩm:{' '}
              <span className="font-semibold text-[#3A64A8] dark:text-[#F8DF8C]">
                {attachedCount} / 6
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Lọc bài tập theo nhóm nội dung"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#DFEAFA] dark:bg-[#1C2845] rounded-full"
            >
              {ASSIGNMENT_FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`px-3.5 py-1.5 text-[13px] font-medium rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#FFFFFF] dark:bg-[#29406E] text-[#1D2B44] dark:text-[#F1F4FB] shadow-xs'
                        : 'text-[#4C5E7D] dark:text-[#AEBCD9] hover:text-[#1D2B44] dark:hover:text-[#F1F4FB]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((item) => {
            const itemFiles = productFiles[item.id] || [];
            const fileCount = itemFiles.length;

            return (
              <article
                key={item.id}
                className="group flex flex-col border border-[#CFD9EE] dark:border-[#2A3B5E] rounded-3xl overflow-hidden bg-[#FFFFFF] dark:bg-[#1A253F] transition-all duration-200 hover:-translate-y-1 hover:border-[#3A64A8]/65 dark:hover:border-[#F8DF8C]/65 hover:shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => onSelectAssignment(item)}
                  aria-label={`Xem chi tiết ${item.title}`}
                  className="block w-full aspect-[4/3] overflow-hidden bg-[#E7EEFC] text-left cursor-pointer"
                >
                  {item.image ? (
                    <SafeImage
                      src={item.image}
                      alt={item.imageAlt}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  ) : item.schematicType === 'royal-collab' ? (
                    <RoyalCollabSchematic />
                  ) : (
                    <StoryContentSchematic />
                  )}
                </button>

                <div className="flex flex-col flex-1 p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] text-[#6B7D9B] dark:text-[#96A9CD] mb-2.5">
                      <span className="font-mono font-semibold text-[#3A64A8] dark:text-[#F8DF8C] tabular-nums">
                        {item.chapterLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.weekLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{item.fileCode}</span>
                    </div>

                    <h2 className="font-serif text-[1.22rem] font-semibold text-[#1D2B44] dark:text-[#F1F4FB] leading-[1.32] group-hover:text-[#3A64A8] dark:group-hover:text-[#8CB7F5] transition-colors">
                      <button
                        type="button"
                        onClick={() => onSelectAssignment(item)}
                        className="text-left focus-visible:underline cursor-pointer"
                      >
                        {item.title}
                      </button>
                    </h2>

                    <p className="mt-3 text-[14px] leading-[1.64] text-[#4C5E7D] dark:text-[#BCC8E1]">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E3EAF6] dark:border-[#2A3B5E] space-y-3">
                    <div className="text-[12.5px] text-[#6B7D9B] dark:text-[#96A9CD] truncate">
                      {fileCount > 0 ? (
                        <span className="inline-flex items-center gap-1.5 text-[#3A64A8] dark:text-[#F8DF8C] font-medium">
                          <Paperclip className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span className="truncate">
                            Đã đính kèm {fileCount} sản phẩm
                          </span>
                        </span>
                      ) : (
                        <span>Chưa đính kèm sản phẩm</span>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-3 text-[13px]">
                      <span className="text-[#6B7D9B] dark:text-[#96A9CD] text-[12.5px]">
                        {item.categoryLabel}
                      </span>

                      <button
                        type="button"
                        onClick={() => onSelectAssignment(item)}
                        className="inline-flex items-center gap-1 font-medium text-[#3A64A8] dark:text-[#8CB7F5] hover:opacity-80 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Xem &amp; đính kèm</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 pt-10 border-t border-[#CFD9EE] dark:border-[#2A3B5E]">
          <div className="mb-5">
            <h2 className="font-serif italic text-[1.55rem] font-semibold text-[#1D2B44] dark:text-[#F1F4FB]">
              Bảng đối chiếu danh mục bài tập (Bài tập 1 → Bài tập 6)
            </h2>
            <p className="mt-1 text-[13.5px] text-[#6B7D9B] dark:text-[#96A9CD]">
              Tổng hợp nhanh tuần học, tên bài tập và số sản phẩm (PDF, hình ảnh…) đã đính kèm.
            </p>
          </div>

          <div className="bg-[#FFFFFF] dark:bg-[#1A253F] border border-[#CFD9EE] dark:border-[#2A3B5E] rounded-3xl overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-[13.5px]">
              <thead className="border-b border-[#CFD9EE] dark:border-[#2A3B5E] bg-[#E7EEFC] dark:bg-[#223052] text-[#4C5E7D] dark:text-[#CBD6EC]">
                <tr>
                  <th className="py-3.5 px-5 font-medium">Tuần / Bài tập</th>
                  <th className="py-3.5 px-5 font-medium">Tên bài tập</th>
                  <th className="py-3.5 px-5 font-medium">Sản phẩm đính kèm</th>
                  <th className="py-3.5 px-5 font-medium text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3EAF6] dark:divide-[#2A3B5E]">
                {WEEKLY_ASSIGNMENTS.map((item) => {
                  const itemFiles = productFiles[item.id] || [];
                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-[#F3F7FD] dark:hover:bg-[#223052] transition-colors"
                    >
                      <td className="py-3.5 px-5 font-mono tabular-nums text-[#1D2B44] dark:text-[#F1F4FB] whitespace-nowrap">
                        {item.weekLabel} · {item.fileCode}
                      </td>
                      <td className="py-3.5 px-5 font-medium text-[#1D2B44] dark:text-[#F1F4FB]">
                        {item.title}
                      </td>
                      <td className="py-3.5 px-5 whitespace-nowrap">
                        {itemFiles.length > 0 ? (
                          <span className="text-[#3A64A8] dark:text-[#8CB7F5] font-medium">
                            {itemFiles.length} tệp (
                            {itemFiles
                              .slice(0, 2)
                              .map((f) => f.name)
                              .join(', ')}
                            {itemFiles.length > 2 ? '…' : ''})
                          </span>
                        ) : (
                          <span className="text-[#6B7D9B] dark:text-[#96A9CD]">
                            Chưa đính kèm
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onSelectAssignment(item)}
                          className="font-medium text-[#3A64A8] dark:text-[#8CB7F5] hover:opacity-80 cursor-pointer"
                        >
                          Mở / Đính kèm
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
