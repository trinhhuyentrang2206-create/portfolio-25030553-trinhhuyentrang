import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Edit3,
  FileText,
  Filter,
} from 'lucide-react';
import { ProjectCategory, ProjectItem } from '../types/portfolio';
import { resolvePdfUrl } from '../utils/pdfUtils';
import { KineticText } from './KineticText';
import { ProjectArtwork, SparkleStar, WavyUnderline } from './Stickers';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  selectedProjectId: string | null;
  onSelectCard: (id: string) => void;
  onOpenProject: (projectId: string) => void;
  onEditProject: (projectId: string) => void;
}

const FILTER_OPTIONS: { value: 'all' | ProjectCategory; label: string }[] = [
  { value: 'all', label: 'Tất cả (6)' },
  { value: 'foundations', label: 'Nền tảng số' },
  { value: 'ai-practice', label: 'Kỹ năng AI' },
  { value: 'collaboration', label: 'Làm việc nhóm' },
  { value: 'ethics', label: 'Đạo đức AI' },
];

export function ProjectsSection({
  projects,
  selectedProjectId,
  onSelectCard,
  onOpenProject,
  onEditProject,
}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');

  const visibleProjects =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  const completedCount = projects.filter((p) => p.completed).length;
  const pdfLinkedCount = projects.filter((p) => resolvePdfUrl(p.evidence.pdfUrl).isValid).length;

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-[#E6DAC2] bg-[#F7F1E3] py-14 md:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#9E5700]">
              <SparkleStar className="h-4 w-4 shrink-0" />
              <span>Dự án học tập · 6 bài tập thành phần chuẩn Mức 4</span>
            </div>
            <KineticText
              as="h2"
              className="mt-2 block font-retro-display text-[clamp(2rem,4.5vw,3rem)] leading-[1.06] font-black text-[#1C7C2C]"
            >
              <span>Dự án · </span>
              <span className="font-retro-italic text-[#9E5700]">6 Bài tập</span>
            </KineticText>
            <WavyUnderline className="mt-1 h-3 w-40" />
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#5E4D3E]">
              Ấn vào từng thẻ bài để làm nổi bật trạng thái đang chọn, sau đó mở xem đầy đủ
              mục tiêu, quy trình, phân tích Mức 4 và minh chứng PDF bền vững.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-4 text-xs font-semibold text-[#5E4D3E]">
            <div>
              <span className="block font-mono text-xl font-extrabold tabular-nums text-[#1C7C2C]">
                {completedCount}/{projects.length}
              </span>
              <span>Bài đã hoàn tất</span>
            </div>
            <div className="h-8 w-px bg-[#DCCCB0]" aria-hidden="true" />
            <div>
              <span className="block font-mono text-xl font-extrabold tabular-nums text-[#9E5700]">
                {pdfLinkedCount}/{projects.length}
              </span>
              <span>PDF gốc đã gắn</span>
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#E5D7BC] pb-5">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Lọc bài tập">
            <span className="mr-1 inline-flex items-center gap-1 text-xs font-semibold text-[#5E4D3E]">
              <Filter className="h-3.5 w-3.5" />
              Lọc:
            </span>
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setFilter(opt.value)}
                  aria-pressed={active}
                  className={`min-h-[36px] cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#1C7C2C] text-white shadow-xs'
                      : 'border border-[#E2D4BA] bg-white text-[#5E4D3E] hover:bg-[#FFF8E2]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-medium text-[#5E4D3E]">
            Mẹo: Các bài chưa gắn link PDF vẫn hiển thị bản tóm tắt &amp; minh họa dự phòng.
          </p>
        </div>

        {/* 6 Project Cards */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => {
            const isSelected = selectedProjectId === project.id;
            const pdfInfo = resolvePdfUrl(project.evidence.pdfUrl);

            return (
              <article
                key={project.id}
                onClick={() => onSelectCard(project.id)}
                data-selected={isSelected}
                className={`selectable-card flex cursor-pointer flex-col overflow-hidden rounded-[22px] border-2 bg-white shadow-xs ${
                  project.accentTone === 'meadow' ? 'selectable-card-meadow' : ''
                } ${
                  isSelected
                    ? project.accentTone === 'meadow'
                      ? 'border-[#1C7C2C]'
                      : 'border-[#9E5700]'
                    : 'border-[#E5D7BC]'
                }`}
              >
                <div className="relative h-40 w-full overflow-hidden border-b border-[#EFE3CB]">
                  <ProjectArtwork projectId={project.id} />
                  <div className="absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#9E5700] font-mono text-sm font-extrabold text-white shadow-xs">
                    {project.number}
                  </div>
                  {project.completed && (
                    <div
                      className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#1C7C2C] shadow-xs"
                      title="Hoàn thành nội dung Mức 4"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Xong</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#5E4D3E]">
                    <span>{project.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.scoreWeight}</span>
                  </div>

                  <KineticText
                    as="h3"
                    className="mt-2 text-lg leading-snug font-extrabold text-[#2B241E]"
                  >
                    {project.shortTitle}
                  </KineticText>

                  <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[#5E4D3E]">
                    {project.goal}
                  </p>

                  <div className="mt-4 flex items-center gap-1.5 border-t border-[#F0E6D2] pt-3 text-xs font-semibold">
                    <FileText
                      className={`h-3.5 w-3.5 shrink-0 ${
                        pdfInfo.isValid ? 'text-[#1C7C2C]' : 'text-[#9E5700]'
                      }`}
                    />
                    <span className={pdfInfo.isValid ? 'text-[#145920]' : 'text-[#874B00]'}>
                      {pdfInfo.isValid
                        ? 'Đã gắn PDF công khai'
                        : 'Bản mẫu · Cần gắn link PDF thật'}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectCard(project.id);
                        onOpenProject(project.id);
                      }}
                      className="inline-flex min-h-[40px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#2B241E] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#9E5700] whitespace-nowrap"
                    >
                      <span>Mở bài &amp; PDF</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectCard(project.id);
                        onEditProject(project.id);
                      }}
                      title="Chỉnh sửa hoặc gắn link PDF cho bài này"
                      className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#DFD2BA] bg-[#FCF9F2] text-[#9E5700] transition-colors hover:bg-[#FFF5D9]"
                      aria-label={`Gắn link minh chứng cho ${project.shortTitle}`}
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
