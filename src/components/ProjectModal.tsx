import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Download,
  Edit3,
  ExternalLink,
  FileText,
  Folder,
  FolderOpen,
  Image as ImageIcon,
  Link2,
  PlayCircle,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { FolderNode, ProjectItem } from '../types/portfolio';
import { resolvePdfUrl } from '../utils/pdfUtils';
import { KineticText } from './KineticText';
import { ProjectArtwork } from './Stickers';

interface ProjectModalProps {
  project: ProjectItem | null;
  initialTab?: 'content' | 'pdf';
  onClose: () => void;
  onEditProject: (projectId: string) => void;
}

function FolderTreeView({ nodes, depth = 0 }: { nodes: FolderNode[]; depth?: number }) {
  return (
    <ul className={depth > 0 ? 'ml-4 space-y-1 border-l border-[#DFD2BA] pl-3' : 'space-y-1.5'}>
      {nodes.map((node) => (
        <li key={node.name}>
          <div className="flex flex-wrap items-center gap-2 rounded-lg bg-white/85 px-2.5 py-1.5 text-xs">
            {node.type === 'folder' ? (
              <FolderOpen className="h-3.5 w-3.5 shrink-0 text-[#9E5700]" />
            ) : (
              <FileText className="h-3.5 w-3.5 shrink-0 text-[#1C7C2C]" />
            )}
            <span className="font-mono font-semibold text-[#2B241E]">{node.name}</span>
            {node.note && (
              <span className="text-[11px] text-[#5E4D3E]">— {node.note}</span>
            )}
          </div>
          {node.children && node.children.length > 0 && (
            <div className="mt-1">
              <FolderTreeView nodes={node.children} depth={depth + 1} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

function FallbackImageCard({
  url,
  caption,
  projectId,
  onEdit,
}: {
  url: string;
  caption: string;
  projectId: string;
  onEdit: () => void;
}) {
  const [failed, setFailed] = useState(false);
  const valid = Boolean(url.trim()) && !url.trim().startsWith('blob:') && !failed;

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5D7BC] bg-white">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#FAF6EC]">
        {valid ? (
          <img
            src={url}
            alt={caption}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center">
            <div className="h-full w-full opacity-55">
              <ProjectArtwork projectId={projectId} />
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#2B241E]/45 p-4 text-center text-white backdrop-blur-[1px]">
              <ImageIcon className="h-6 w-6 opacity-90" />
              <p className="mt-1.5 text-xs font-bold">
                Khung minh họa dự phòng (chưa gắn URL ảnh thật)
              </p>
              <button
                type="button"
                onClick={onEdit}
                className="mt-2 inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#9E5700] hover:bg-[#FAF6EC]"
              >
                <Edit3 className="h-3 w-3" />
                <span>Dán URL ảnh</span>
              </button>
            </div>
          </div>
        )}
      </div>
      <p className="p-3 text-xs leading-relaxed text-[#5E4D3E]">{caption}</p>
    </div>
  );
}

export function ProjectModal({
  project,
  initialTab = 'content',
  onClose,
  onEditProject,
}: ProjectModalProps) {
  const [tab, setTab] = useState<'content' | 'pdf'>(initialTab);
  const [iframeError, setIframeError] = useState(false);
  const [selectedPrinciple, setSelectedPrinciple] = useState<string | null>(null);

  useEffect(() => {
    setTab(initialTab);
    setIframeError(false);
    setSelectedPrinciple(null);
  }, [project?.id, initialTab]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const pdfInfo = resolvePdfUrl(project?.evidence.pdfUrl);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B241E]/65 p-3 backdrop-blur-xs sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Chi tiết ${project.title}`}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[28px] border-2 border-white bg-[#FCF9F2] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Strip */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E5D7BC] bg-gradient-to-r from-[#FFF0BE] via-[#F6E2A8] to-[#FFF5D6] px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#6E3B00]">
                  <span className="font-mono">Bài {project.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.rubricRef}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{project.scoreWeight}</span>
                </div>
                <KineticText
                  as="h2"
                  className="mt-1 text-xl leading-tight font-extrabold text-[#2B241E] sm:text-2xl"
                >
                  {project.title}
                </KineticText>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-[#2B241E] shadow-sm transition-colors hover:bg-[#2B241E] hover:text-white"
                aria-label="Đóng cửa sổ"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Toolbar: Segmented Tabs + Quick Edit Link */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5D7BC] bg-white px-5 py-3 sm:px-6">
              <div className="flex items-center gap-1.5 rounded-full bg-[#FCF5E5] p-1">
                <button
                  type="button"
                  onClick={() => setTab('content')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    tab === 'content'
                      ? 'bg-[#2B241E] text-white shadow-sm'
                      : 'text-[#5E4D3E] hover:text-[#2B241E]'
                  }`}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Nội dung &amp; Mức 4</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTab('pdf')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    tab === 'pdf'
                      ? 'bg-[#9E5700] text-white shadow-sm'
                      : 'text-[#5E4D3E] hover:text-[#2B241E]'
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Xem PDF &amp; Minh chứng</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => onEditProject(project.id)}
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-[#9E5700]/30 bg-[#FAF6EC] px-3.5 py-1.5 text-xs font-bold text-[#9E5700] transition-colors hover:bg-[#FFF5D6] whitespace-nowrap"
              >
                <Edit3 className="h-3.5 w-3.5" />
                <span>Chỉnh sửa / Gắn link minh chứng</span>
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6">
              {tab === 'content' ? (
                <div className="space-y-6">
                  {/* Sample Data Hint Banner */}
                  {project.isSampleData && (
                    <div className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-[#1C7C2C]/25 bg-[#EAF5EA] p-4 text-xs text-[#204523]">
                      <div className="flex gap-2.5">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#1C7C2C]" />
                        <div>
                          <span className="font-bold">Ghi chú thay dữ liệu thật: </span>
                          {project.placeholderHint}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Goal + Summary */}
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-2xl border border-[#E5D7BC] bg-white p-5">
                      <h3 className="text-xs font-bold tracking-wide text-[#9E5700]">
                        Mục tiêu bài tập
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#2B241E]">
                        {project.goal}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#E5D7BC] bg-white p-5">
                      <h3 className="text-xs font-bold tracking-wide text-[#1C7C2C]">
                        Tóm tắt kết quả
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#2B241E]">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  {/* Workflow Steps */}
                  <div className="rounded-2xl border border-[#E5D7BC] bg-white p-5">
                    <h3 className="text-sm font-extrabold text-[#2B241E]">
                      Quy trình thực hiện chi tiết
                    </h3>
                    <ol className="mt-3 space-y-2.5">
                      {project.workflow.map((step, idx) => (
                        <li
                          key={idx}
                          className="flex gap-3 rounded-xl bg-[#FCF9F2] p-3 text-sm leading-relaxed text-[#2B241E]"
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#9E5700] font-mono text-xs font-bold text-white">
                            {idx + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Exercise 1 Specific: Folder Tree & Naming Rule */}
                  {project.folderTree && (
                    <div className="rounded-2xl border-2 border-[#E5D7BC] bg-[#FCF5E5] p-5">
                      <div className="mb-3 flex items-center gap-2 text-sm font-extrabold text-[#9E5700]">
                        <Folder className="h-4 w-4" />
                        <span>Cấu trúc thư mục khoa học (4 tầng)</span>
                      </div>
                      <FolderTreeView nodes={project.folderTree} />
                      {project.namingRuleExplanation && (
                        <div className="mt-4 rounded-xl bg-white p-4 text-xs leading-relaxed text-[#2B241E] border border-[#DFD2BA]">
                          <span className="font-bold text-[#9E5700]">
                            Quy tắc đặt tên &amp; lý do thiết kế:{' '}
                          </span>
                          {project.namingRuleExplanation}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Exercise 2 Specific: Search Operators + CRAAP Evaluation */}
                  {project.searchOperators && (
                    <div className="space-y-5">
                      <div className="overflow-hidden rounded-2xl border border-[#C7DEC4] bg-white">
                        <div className="border-b border-[#DCEAD9] bg-[#EAF5EA] px-4 py-3 text-sm font-extrabold text-[#145920]">
                          Bảng tổng hợp &gt;4 toán tử tìm kiếm học thuật đã dùng
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full min-w-[600px] text-left text-xs">
                            <thead className="border-b border-[#DCEAD9] text-[#145920]">
                              <tr>
                                <th className="px-4 py-2.5 font-bold">Toán tử</th>
                                <th className="px-4 py-2.5 font-bold">Câu truy vấn mẫu</th>
                                <th className="px-4 py-2.5 font-bold">Mục đích lọc</th>
                                <th className="px-4 py-2.5 font-bold">Hiệu quả</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#EEF5EC]">
                              {project.searchOperators.map((row) => (
                                <tr key={row.operator}>
                                  <td className="px-4 py-2.5 font-mono font-bold text-[#9E5700]">
                                    {row.operator}
                                  </td>
                                  <td className="px-4 py-2.5 font-mono text-[#2B241E]">
                                    {row.query}
                                  </td>
                                  <td className="px-4 py-2.5 text-[#5E4D3E]">{row.purpose}</td>
                                  <td className="px-4 py-2.5 font-semibold text-[#145920]">
                                    {row.foundCount}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {project.sourceEvaluations && (
                        <div className="overflow-hidden rounded-2xl border border-[#E5D7BC] bg-white">
                          <div className="border-b border-[#EFE3C8] bg-[#FCF5E5] px-4 py-3 text-sm font-extrabold text-[#9E5700]">
                            Bảng đánh giá độ tin cậy nguồn tin (Khung CRAAP)
                          </div>
                          <div className="overflow-x-auto">
                            <table className="w-full min-w-[680px] text-left text-xs">
                              <thead className="border-b border-[#EFE3C8] text-[#9E5700]">
                                <tr>
                                  <th className="px-4 py-2.5 font-bold">Nguồn tin</th>
                                  <th className="px-4 py-2.5 font-bold">Mới (C)</th>
                                  <th className="px-4 py-2.5 font-bold">Uy tín (A)</th>
                                  <th className="px-4 py-2.5 font-bold">Chính xác (A)</th>
                                  <th className="px-4 py-2.5 font-bold">Kết luận</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#F3ECE0]">
                                {project.sourceEvaluations.map((s) => (
                                  <tr key={s.title}>
                                    <td className="px-4 py-2.5">
                                      <div className="font-bold text-[#2B241E]">{s.title}</div>
                                      <div className="font-mono text-[11px] text-[#5E4D3E]">
                                        {s.domain}
                                      </div>
                                    </td>
                                    <td className="px-4 py-2.5 text-[#5E4D3E]">{s.currency}</td>
                                    <td className="px-4 py-2.5 text-[#5E4D3E]">{s.authority}</td>
                                    <td className="px-4 py-2.5 text-[#5E4D3E]">{s.accuracy}</td>
                                    <td className="px-4 py-2.5 font-bold text-[#145920]">
                                      {s.verdict}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Exercise 3 Specific: Prompt Comparisons & AI Mechanism */}
                  {project.promptComparisons && (
                    <div className="space-y-4">
                      {project.promptComparisons.map((comp) => (
                        <div
                          key={comp.taskLabel}
                          className="rounded-2xl border border-[#E5D7BC] bg-white p-5"
                        >
                          <h4 className="text-sm font-extrabold text-[#9E5700]">
                            {comp.taskLabel}
                          </h4>
                          <div className="mt-3 grid gap-3 md:grid-cols-2">
                            <div className="rounded-xl border border-[#E5D7BC] bg-[#FAF6EC] p-3.5 text-xs">
                              <span className="font-bold text-[#5E4D3E]">
                                Prompt ban đầu (chưa tối ưu)
                              </span>
                              <p className="mt-1.5 font-mono leading-relaxed text-[#2B241E]">
                                &ldquo;{comp.initialPrompt}&rdquo;
                              </p>
                            </div>
                            <div className="rounded-xl border-2 border-[#1C7C2C]/45 bg-[#EAF5EA] p-3.5 text-xs">
                              <span className="font-bold text-[#145920]">
                                Prompt cải tiến (Chuẩn RTCF)
                              </span>
                              <p className="mt-1.5 font-mono leading-relaxed text-[#2B241E]">
                                &ldquo;{comp.improvedPrompt}&rdquo;
                              </p>
                            </div>
                          </div>
                          <div className="mt-3 space-y-1 text-xs leading-relaxed text-[#5E4D3E]">
                            <p>
                              <strong className="text-[#2B241E]">Vì sao hiệu quả hơn: </strong>
                              {comp.whyItWorks}
                            </p>
                            <p>
                              <strong className="text-[#145920]">Kết quả nổi bật: </strong>
                              {comp.outputHighlight}
                            </p>
                          </div>
                        </div>
                      ))}

                      {project.aiMechanismNote && (
                        <div className="rounded-2xl border border-[#9E5700]/20 bg-[#FCF5E5] p-5 text-sm leading-relaxed text-[#2B241E]">
                          <h4 className="text-xs font-bold tracking-wide text-[#9E5700]">
                            Giải thích cơ chế phản hồi của AI (LLM)
                          </h4>
                          <p className="mt-1.5">{project.aiMechanismNote}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Exercise 4 Specific: Group Collaboration Plan */}
                  {project.teamTasks && (
                    <div className="space-y-3">
                      <div className="overflow-hidden rounded-2xl border border-[#C7DEC4] bg-white">
                        <div className="border-b border-[#DCEAD9] bg-[#EAF5EA] px-4 py-3 text-sm font-extrabold text-[#145920]">
                          Bảng kế hoạch, phân công &amp; tiến độ nhóm
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full min-w-[640px] text-left text-xs">
                            <thead className="border-b border-[#DCEAD9] text-[#145920]">
                              <tr>
                                <th className="px-4 py-2.5 font-bold">Thành viên</th>
                                <th className="px-4 py-2.5 font-bold">Vai trò &amp; Nhiệm vụ</th>
                                <th className="px-4 py-2.5 font-bold">Công cụ</th>
                                <th className="px-4 py-2.5 font-bold">Tiến độ</th>
                                <th className="px-4 py-2.5 font-bold">Trạng thái</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#EEF5EC]">
                              {project.teamTasks.map((t) => (
                                <tr key={t.member}>
                                  <td className="px-4 py-2.5 font-bold text-[#2B241E]">
                                    {t.member}
                                    <div className="font-mono text-[10px] font-normal text-[#5E4D3E]">
                                      Hạn: {t.deadline}
                                    </div>
                                  </td>
                                  <td className="px-4 py-2.5 text-[#5E4D3E]">
                                    <div className="font-semibold text-[#2B241E]">{t.role}</div>
                                    <div>{t.task}</div>
                                  </td>
                                  <td className="px-4 py-2.5 font-mono text-[#145920]">
                                    {t.tool}
                                  </td>
                                  <td className="px-4 py-2.5">
                                    <div className="flex items-center gap-2">
                                      <div className="h-2 w-16 overflow-hidden rounded-full bg-[#F3E9D2]">
                                        <div
                                          className="h-full rounded-full bg-[#1C7C2C]"
                                          style={{ width: `${t.progress}%` }}
                                        />
                                      </div>
                                      <span className="font-mono tabular-nums font-bold text-[#2B241E]">
                                        {t.progress}%
                                      </span>
                                    </div>
                                  </td>
                                  <td className="px-4 py-2.5 font-bold text-[#145920]">
                                    {t.status}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                      {project.collaborationInsight && (
                        <div className="rounded-xl border border-[#C7DEC4] bg-[#F2F8F0] p-4 text-xs leading-relaxed text-[#204523]">
                          <strong>Tối ưu quy trình: </strong>
                          {project.collaborationInsight}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Exercise 5 Specific: Creative Output Showcase */}
                  {project.aiOutputShowcase && project.creationSteps && (
                    <div className="space-y-4">
                      <div className="rounded-2xl border-2 border-[#9E5700]/25 bg-gradient-to-br from-[#FCF5E5] to-white p-5">
                        <span className="text-xs font-bold text-[#9E5700]">
                          Sản phẩm số trưng bày · {project.aiOutputShowcase.format}
                        </span>
                        <h4 className="mt-1 text-lg font-extrabold text-[#2B241E]">
                          {project.aiOutputShowcase.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[#5E4D3E]">
                          {project.aiOutputShowcase.description}
                        </p>
                        <div className="mt-3 rounded-xl border border-[#E5D7BC] bg-white p-3 text-xs">
                          <span className="font-bold text-[#9E5700]">Prompt minh họa đã dùng: </span>
                          <span className="font-mono text-[#2B241E]">
                            &ldquo;{project.aiOutputShowcase.promptUsed}&rdquo;
                          </span>
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        {project.creationSteps.map((s) => (
                          <div
                            key={s.stepNumber}
                            className="rounded-2xl border border-[#E5D7BC] bg-white p-4 text-xs"
                          >
                            <div className="flex items-center justify-between font-mono font-bold">
                              <span className="text-[#9E5700]">{s.stepNumber}</span>
                              <span className="text-[#1C7C2C]">{s.tool}</span>
                            </div>
                            <h5 className="mt-1.5 text-sm font-extrabold text-[#2B241E]">
                              {s.title}
                            </h5>
                            <p className="mt-1 leading-relaxed text-[#5E4D3E]">{s.detail}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Exercise 6 Specific: 7 Ethics Principles + Policy Links */}
                  {project.ethicsPrinciples && (
                    <div className="space-y-4">
                      <div>
                        <h4 className="mb-3 text-sm font-extrabold text-[#2B241E]">
                          Bộ {project.ethicsPrinciples.length} nguyên tắc sử dụng AI có trách nhiệm
                        </h4>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {project.ethicsPrinciples.map((p) => {
                            const active = selectedPrinciple === p.number;
                            return (
                              <div
                                key={p.number}
                                role="button"
                                tabIndex={0}
                                onClick={() => setSelectedPrinciple(active ? null : p.number)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    setSelectedPrinciple(active ? null : p.number);
                                  }
                                }}
                                data-selected={active}
                                className="selectable-card cursor-pointer rounded-2xl border-2 border-[#E5D7BC] bg-white p-4 text-xs"
                              >
                                <div className="font-mono font-bold text-[#9E5700]">
                                  Nguyên tắc {p.number}
                                </div>
                                <h5 className="mt-1 text-sm font-extrabold text-[#2B241E]">
                                  {p.title}
                                </h5>
                                <p className="mt-1.5 leading-relaxed text-[#2B241E]">
                                  {p.commitment}
                                </p>
                                <p className="mt-1.5 text-[#145920]">
                                  <strong>Thực hành: </strong>
                                  {p.practice}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {project.policyLinks && (
                        <div className="rounded-2xl border border-[#C7DEC4] bg-[#EAF5EA] p-4">
                          <h4 className="text-xs font-extrabold text-[#145920]">
                            Liên kết chính sách &amp; khung tham chiếu uy tín
                          </h4>
                          <ul className="mt-2 space-y-2 text-xs">
                            {project.policyLinks.map((pl) => (
                              <li key={pl.url} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white p-3">
                                <div>
                                  <div className="font-bold text-[#2B241E]">{pl.label}</div>
                                  <div className="text-[#5E4D3E]">{pl.note}</div>
                                </div>
                                <a
                                  href={pl.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-bold text-[#9E5700] hover:underline whitespace-nowrap"
                                >
                                  <span>Mở tài liệu</span>
                                  <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {project.ethicsChallengeAnalysis && (
                        <div className="rounded-2xl border border-[#E5D7BC] bg-[#FCF5E5] p-4 text-sm leading-relaxed text-[#2B241E]">
                          <strong className="text-[#9E5700]">
                            Tư duy phản biện &amp; giải pháp thách thức đạo đức:{' '}
                          </strong>
                          {project.ethicsChallengeAnalysis}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Level 4 Analysis & Takeaway */}
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-2xl border border-[#9E5700]/25 bg-[#FCF5E5] p-5">
                      <h3 className="text-xs font-bold text-[#9E5700]">
                        Phân tích đạt chuẩn Mức 4 (Xuất sắc)
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#2B241E]">
                        {project.level4Analysis}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#1C7C2C]/25 bg-[#EAF5EA] p-5">
                      <h3 className="text-xs font-bold text-[#145920]">
                        Bài học cốt lõi rút ra
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#2B241E]">
                        {project.keyTakeaway}
                      </p>
                      <p className="mt-3 text-xs font-medium text-[#145920]">
                        Công cụ: {project.toolsUsed.join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                /* TAB 2: Persistent 3-Layer PDF & Visual Evidence Viewer */
                <div className="space-y-6">
                  {/* PDF Embed Panel */}
                  <div className="overflow-hidden rounded-2xl border-2 border-[#E5D7BC] bg-white">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE3C8] bg-[#FAF6EC] px-4 py-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-sm font-extrabold text-[#2B241E]">
                          <FileText className="h-4 w-4 shrink-0 text-[#9E5700]" />
                          <span className="truncate">{project.evidence.pdfTitle}</span>
                        </div>
                        <p className="mt-0.5 text-xs text-[#5E4D3E]">
                          {pdfInfo.helperMessage}
                        </p>
                      </div>

                      {pdfInfo.isValid && (
                        <div className="flex shrink-0 items-center gap-2">
                          <a
                            href={pdfInfo.openUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#2B241E] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#9E5700] whitespace-nowrap"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>Mở tab mới</span>
                          </a>
                          <a
                            href={pdfInfo.downloadUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#9E5700] bg-white px-3.5 py-1.5 text-xs font-bold text-[#9E5700] hover:bg-[#FCF5E5] whitespace-nowrap"
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>Tải PDF</span>
                          </a>
                        </div>
                      )}
                    </div>

                    {pdfInfo.isValid && !iframeError ? (
                      <div className="bg-[#F7F3EA]">
                        <iframe
                          src={pdfInfo.embedUrl}
                          title={project.evidence.pdfTitle}
                          className="h-[460px] w-full border-0"
                          loading="lazy"
                          onError={() => setIframeError(true)}
                        />
                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EFE3C8] bg-white px-4 py-2 text-xs text-[#5E4D3E]">
                          <span>
                            Không thấy trang PDF? Có thể link đang khóa quyền xem hoặc trình duyệt chặn nhúng.
                          </span>
                          <a
                            href={pdfInfo.openUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-[#9E5700] hover:underline"
                          >
                            Mở trực tiếp trên tab mới →
                          </a>
                        </div>
                      </div>
                    ) : (
                      /* Explicit fallback view — never show an empty frame */
                      <div className="p-6 sm:p-8">
                        <div className="mx-auto max-w-xl rounded-2xl border-2 border-dashed border-[#DFD2BA] bg-[#FCF9F2] p-6 text-center">
                          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF5D6] text-[#9E5700]">
                            <FileText className="h-6 w-6" />
                          </div>
                          <h4 className="mt-3 text-base font-extrabold text-[#2B241E]">
                            {pdfInfo.isBlobRejected
                              ? 'Đã chặn đường dẫn PDF tạm thời (blob:/data:)'
                              : iframeError
                                ? 'Không nhúng trực tiếp được khung PDF'
                                : 'Chưa gắn URL PDF cố định cho bài tập này'}
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-[#5E4D3E]">
                            {project.evidence.pdfFallbackNote} Để giảng viên và bạn bè mở link
                            cũng thấy đầy đủ PDF gốc, hãy tải PDF lên Google Drive (bật quyền
                            &ldquo;Bất kỳ ai có liên kết đều xem được&rdquo;), dán vào mục Chỉnh
                            sửa rồi bấm <strong>Copy JSON cấu hình</strong> dán vào mã nguồn.
                          </p>
                          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => onEditProject(project.id)}
                              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full bg-[#9E5700] px-4 py-2 text-xs font-bold text-white hover:bg-[#7A4300]"
                            >
                              <Link2 className="h-3.5 w-3.5" />
                              <span>Gắn link PDF công khai</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setTab('content')}
                              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[#2B241E] bg-white px-4 py-2 text-xs font-bold text-[#2B241E] hover:bg-[#FAF6EC]"
                            >
                              <BookOpen className="h-3.5 w-3.5" />
                              <span>Xem bản dự phòng (tóm tắt)</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* External Video / Artifact Links */}
                  {(project.evidence.videoUrl || project.evidence.externalArtifactUrl) && (
                    <div className="flex flex-wrap gap-3">
                      {project.evidence.videoUrl && (
                        <a
                          href={project.evidence.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#1C7C2C]/40 bg-[#EAF5EA] px-4 py-2 text-xs font-bold text-[#145920] hover:bg-[#DFF0DC]"
                        >
                          <PlayCircle className="h-4 w-4" />
                          <span>{project.evidence.videoLabel || 'Xem video minh chứng'}</span>
                        </a>
                      )}
                      {project.evidence.externalArtifactUrl && (
                        <a
                          href={project.evidence.externalArtifactUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#9E5700]/40 bg-[#FCF5E5] px-4 py-2 text-xs font-bold text-[#9E5700] hover:bg-[#FFF5D6]"
                        >
                          <ExternalLink className="h-4 w-4" />
                          <span>{project.evidence.externalArtifactLabel || 'Mở sản phẩm gốc'}</span>
                        </a>
                      )}
                    </div>
                  )}

                  {/* Screenshot / Backup Visual Evidence Gallery */}
                  <div>
                    <h4 className="mb-3 text-sm font-extrabold text-[#2B241E]">
                      Minh chứng hình ảnh (bản dự phòng khi PDF không tải)
                    </h4>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {project.evidence.images.map((img, i) => (
                        <FallbackImageCard
                          key={`${project.id}-img-${i}`}
                          url={img.url}
                          caption={img.caption}
                          projectId={project.id}
                          onEdit={() => onEditProject(project.id)}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
