import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  RotateCcw,
  Save,
  Upload,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PortfolioConfig } from '../types/portfolio';
import { resolvePdfUrl } from '../utils/pdfUtils';
import { KineticText } from './KineticText';

interface EditConfigModalProps {
  open: boolean;
  config: PortfolioConfig;
  focusProjectId?: string | null;
  onSaveConfig: (next: PortfolioConfig) => void;
  onResetDefault: () => void;
  onClose: () => void;
}

export function EditConfigModal({
  open,
  config,
  focusProjectId,
  onSaveConfig,
  onResetDefault,
  onClose,
}: EditConfigModalProps) {
  const [draft, setDraft] = useState<PortfolioConfig>(config);
  const [activeTab, setActiveTab] = useState<'profile' | 'projects' | 'json'>('projects');
  const [selectedProjId, setSelectedProjId] = useState<string>(
    focusProjectId || config.projects[0]?.id || 'bai-1'
  );
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setDraft(JSON.parse(JSON.stringify(config)));
      if (focusProjectId) {
        setActiveTab('projects');
        setSelectedProjId(focusProjectId);
      }
      setFeedback(null);
      setImportError(null);
      setCopied(false);
    }
  }, [open, config, focusProjectId]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const currentProject =
    draft.projects.find((p) => p.id === selectedProjId) ?? draft.projects[0];
  const pdfCheck = resolvePdfUrl(currentProject?.evidence.pdfUrl);

  const updateStudentField = <K extends keyof PortfolioConfig['student']>(
    field: K,
    value: PortfolioConfig['student'][K]
  ) => {
    setDraft((prev) => ({
      ...prev,
      student: { ...prev.student, [field]: value },
    }));
  };

  const updateCurrentProject = (updater: (p: PortfolioConfig['projects'][number]) => PortfolioConfig['projects'][number]) => {
    setDraft((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === selectedProjId ? updater(p) : p)),
    }));
  };

  const handleSave = () => {
    onSaveConfig({
      ...draft,
      lastUpdated: new Date().toLocaleDateString('vi-VN'),
    });
    setFeedback('Đã lưu vào localStorage trình duyệt! Muốn người khác mở link cũng thấy đủ PDF thật, hãy vào tab "Xuất / Copy JSON" để dán vào mã nguồn.');
  };

  const jsonOutput = JSON.stringify(draft, null, 2);

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(jsonOutput);
      setCopied(true);
      setFeedback('Đã sao chép toàn bộ JSON cấu hình vào bộ nhớ tạm.');
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setFeedback('Trình duyệt không cho phép copy tự động — bạn có thể chọn toàn bộ khung JSON bên dưới rồi nhấn Ctrl+C.');
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([jsonOutput], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `portfolio-config-${draft.student.studentId || 'student'}.json`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setFeedback('Đã tải xuống file JSON cấu hình.');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as PortfolioConfig;
        if (!parsed || !parsed.student || !Array.isArray(parsed.projects)) {
          throw new Error('Cấu trúc file JSON không hợp lệ.');
        }
        setDraft(parsed);
        setImportError(null);
        setFeedback('Đã nhập cấu hình JSON thành công. Nhấn "Lưu thay đổi" để áp dụng.');
      } catch (err) {
        setImportError(err instanceof Error ? err.message : 'Không đọc được file JSON.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="edit-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B241E]/65 p-3 backdrop-blur-xs sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Chỉnh sửa và gắn link minh chứng bền vững"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[28px] border-2 border-white bg-[#FCF9F2] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E5D7BC] bg-gradient-to-r from-[#FFF0BE] via-[#F6E2A8] to-[#FFF5D6] px-6 py-4">
              <div>
                <p className="text-xs font-bold text-[#9E5700]">
                  Cấu hình minh chứng bền vững (Không dùng link blob tạm)
                </p>
                <KineticText as="h2" className="mt-0.5 text-xl font-extrabold text-[#2B241E] sm:text-2xl">
                  Chỉnh sửa / Gắn link PDF &amp; ảnh thật
                </KineticText>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-[#2B241E] shadow-sm hover:bg-[#2B241E] hover:text-white"
                aria-label="Đóng trình chỉnh sửa"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap items-center gap-2 border-b border-[#E5D7BC] bg-white px-6 py-3">
              {[
                { id: 'projects', label: 'Gắn link PDF & 6 bài tập' },
                { id: 'profile', label: 'Thông tin sinh viên' },
                { id: 'json', label: 'Xuất / Copy JSON cố định' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id as 'profile' | 'projects' | 'json')}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    activeTab === t.id
                      ? 'bg-[#2B241E] text-white'
                      : 'bg-[#FCF5E5] text-[#5E4D3E] hover:bg-[#FFF5D6]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {feedback && (
                <div className="mb-4 rounded-xl border border-[#1C7C2C]/30 bg-[#EAF5EA] p-3 text-xs font-semibold text-[#204523]">
                  {feedback}
                </div>
              )}

              {activeTab === 'projects' && currentProject && (
                <div className="space-y-5">
                  <div className="flex flex-wrap gap-2">
                    {draft.projects.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedProjId(p.id)}
                        className={`cursor-pointer rounded-xl border-2 px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                          selectedProjId === p.id
                            ? 'border-[#9E5700] bg-[#9E5700] text-white'
                            : 'border-[#E5D7BC] bg-white text-[#5E4D3E] hover:border-[#9E5700]/50'
                        }`}
                      >
                        Bài {p.number}
                      </button>
                    ))}
                  </div>

                  <div className="rounded-2xl border border-[#E5D7BC] bg-white p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-extrabold text-[#2B241E]">
                        Bài {currentProject.number}: {currentProject.title}
                      </h3>
                      <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-[#145920]">
                        <input
                          type="checkbox"
                          checked={currentProject.completed}
                          onChange={(e) =>
                            updateCurrentProject((p) => ({
                              ...p,
                              completed: e.target.checked,
                            }))
                          }
                          className="h-4 w-4 accent-[#1C7C2C]"
                        />
                        Đánh dấu hoàn thành
                      </label>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#9E5700]">
                        URL PDF công khai (Google Drive /view hoặc /preview, hoặc /pdf/ten-file.pdf)
                      </label>
                      <input
                        type="url"
                        value={currentProject.evidence.pdfUrl}
                        onChange={(e) =>
                          updateCurrentProject((p) => ({
                            ...p,
                            evidence: { ...p.evidence, pdfUrl: e.target.value },
                          }))
                        }
                        placeholder="https://drive.google.com/file/d/ID_FILE/view?usp=sharing"
                        className="mt-1.5 w-full rounded-xl border border-[#DFD2BA] bg-[#FCF9F2] px-3.5 py-2.5 font-mono text-xs text-[#2B241E] focus:border-[#9E5700] focus:outline-none"
                      />
                      <p
                        className={`mt-1.5 text-xs ${
                          pdfCheck.isBlobRejected
                            ? 'font-bold text-red-700'
                            : pdfCheck.isValid
                              ? 'text-[#145920]'
                              : 'text-[#5E4D3E]'
                        }`}
                      >
                        {pdfCheck.helperMessage}
                      </p>
                      {pdfCheck.sourceType === 'google-drive' && (
                        <p className="mt-1 font-mono text-[11px] text-[#1C7C2C]">
                          Link nhúng tự động: {pdfCheck.embedUrl}
                        </p>
                      )}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold text-[#5E4D3E]">
                          URL ảnh minh họa 1 (bản dự phòng)
                        </label>
                        <input
                          type="url"
                          value={currentProject.evidence.images[0]?.url || ''}
                          onChange={(e) =>
                            updateCurrentProject((p) => {
                              const nextImgs = [...p.evidence.images];
                              nextImgs[0] = {
                                url: e.target.value,
                                caption: nextImgs[0]?.caption || 'Ảnh minh chứng 1',
                                isPlaceholder: !e.target.value.trim(),
                              };
                              return { ...p, evidence: { ...p.evidence, images: nextImgs } };
                            })
                          }
                          placeholder="https://... hoặc /assets/bai1.png"
                          className="mt-1.5 w-full rounded-xl border border-[#DFD2BA] bg-[#FCF9F2] px-3 py-2 font-mono text-xs focus:border-[#9E5700] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#5E4D3E]">
                          URL ảnh minh họa 2 (bản dự phòng)
                        </label>
                        <input
                          type="url"
                          value={currentProject.evidence.images[1]?.url || ''}
                          onChange={(e) =>
                            updateCurrentProject((p) => {
                              const nextImgs = [...p.evidence.images];
                              nextImgs[1] = {
                                url: e.target.value,
                                caption: nextImgs[1]?.caption || 'Ảnh minh chứng 2',
                                isPlaceholder: !e.target.value.trim(),
                              };
                              return { ...p, evidence: { ...p.evidence, images: nextImgs } };
                            })
                          }
                          placeholder="https://... hoặc /assets/bai1-2.png"
                          className="mt-1.5 w-full rounded-xl border border-[#DFD2BA] bg-[#FCF9F2] px-3 py-2 font-mono text-xs focus:border-[#9E5700] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold text-[#5E4D3E]">
                          Link video minh chứng (tùy chọn)
                        </label>
                        <input
                          type="url"
                          value={currentProject.evidence.videoUrl || ''}
                          onChange={(e) =>
                            updateCurrentProject((p) => ({
                              ...p,
                              evidence: { ...p.evidence, videoUrl: e.target.value },
                            }))
                          }
                          placeholder="https://youtu.be/... hoặc Drive video"
                          className="mt-1.5 w-full rounded-xl border border-[#DFD2BA] bg-[#FCF9F2] px-3 py-2 font-mono text-xs focus:border-[#9E5700] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#5E4D3E]">
                          Link sản phẩm ngoài (Canva / Slides / Docs)
                        </label>
                        <input
                          type="url"
                          value={currentProject.evidence.externalArtifactUrl || ''}
                          onChange={(e) =>
                            updateCurrentProject((p) => ({
                              ...p,
                              evidence: { ...p.evidence, externalArtifactUrl: e.target.value },
                            }))
                          }
                          placeholder="https://www.canva.com/..."
                          className="mt-1.5 w-full rounded-xl border border-[#DFD2BA] bg-[#FCF9F2] px-3 py-2 font-mono text-xs focus:border-[#9E5700] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'profile' && (
                <div className="grid gap-4 rounded-2xl border border-[#E5D7BC] bg-white p-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-[#5E4D3E]">Họ và tên</label>
                    <input
                      value={draft.student.fullName}
                      onChange={(e) => updateStudentField('fullName', e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#DFD2BA] bg-[#FCF9F2] px-3 py-2 text-sm focus:border-[#9E5700] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#5E4D3E]">MSSV</label>
                    <input
                      value={draft.student.studentId}
                      onChange={(e) => updateStudentField('studentId', e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#DFD2BA] bg-[#FCF9F2] px-3 py-2 font-mono text-sm focus:border-[#9E5700] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#5E4D3E]">Ngành học</label>
                    <input
                      value={draft.student.major}
                      onChange={(e) => updateStudentField('major', e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#DFD2BA] bg-[#FCF9F2] px-3 py-2 text-sm focus:border-[#9E5700] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#5E4D3E]">Lớp</label>
                    <input
                      value={draft.student.className}
                      onChange={(e) => updateStudentField('className', e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#DFD2BA] bg-[#FCF9F2] px-3 py-2 text-sm focus:border-[#9E5700] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-[#5E4D3E]">
                      Tên trường đại học
                    </label>
                    <input
                      value={draft.student.university}
                      onChange={(e) => updateStudentField('university', e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#DFD2BA] bg-[#FCF9F2] px-3 py-2 text-sm focus:border-[#9E5700] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-[#9E5700]">
                      URL ảnh chân dung công khai (để trống sẽ hiển thị khung mẫu)
                    </label>
                    <input
                      type="url"
                      value={draft.student.avatarUrl}
                      onChange={(e) => updateStudentField('avatarUrl', e.target.value)}
                      placeholder="https://... hoặc /avatar.jpg"
                      className="mt-1 w-full rounded-xl border border-[#DFD2BA] bg-[#FCF9F2] px-3 py-2 font-mono text-xs focus:border-[#9E5700] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-[#5E4D3E]">
                      Đoạn giới thiệu bản thân
                    </label>
                    <textarea
                      rows={3}
                      value={draft.student.bio}
                      onChange={(e) => updateStudentField('bio', e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#DFD2BA] bg-[#FCF9F2] px-3 py-2 text-sm leading-relaxed focus:border-[#9E5700] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {activeTab === 'json' && (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-[#1C7C2C]/30 bg-[#EAF5EA] p-4 text-xs leading-relaxed text-[#204523]">
                    <p className="font-bold">
                      Vì sao cần Copy JSON dán vào mã nguồn trước khi gửi link cho giảng viên?
                    </p>
                    <p className="mt-1">
                      Dữ liệu lưu trong <code className="font-mono">localStorage</code> chỉ hiển
                      thị trên máy của riêng bạn. Khi đã gắn xong toàn bộ link PDF Google Drive
                      công khai, hãy nhấn <strong>Copy JSON cấu hình</strong> và thay vào biến{' '}
                      <code className="font-mono">DEFAULT_PORTFOLIO_CONFIG</code> trong{' '}
                      <code className="font-mono">src/data/portfolioData.ts</code> — nhờ vậy bất
                      kỳ ai mở link chia sẻ đều thấy đủ 100% PDF gốc!
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleCopyJson}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full bg-[#9E5700] px-4 py-2 text-xs font-bold text-white hover:bg-[#7A4300]"
                    >
                      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>{copied ? 'Đã copy JSON' : 'Copy JSON cấu hình'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadJson}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[#2B241E] bg-white px-4 py-2 text-xs font-bold text-[#2B241E] hover:bg-[#FAF6EC]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Xuất file JSON</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[#1C7C2C] bg-[#EAF5EA] px-4 py-2 text-xs font-bold text-[#145920] hover:bg-[#DFF0DC]"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      <span>Nhập file JSON</span>
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="application/json"
                      onChange={handleImportFile}
                      className="hidden"
                    />
                  </div>

                  {importError && (
                    <p className="text-xs font-bold text-red-700">{importError}</p>
                  )}

                  <textarea
                    readOnly
                    rows={12}
                    value={jsonOutput}
                    className="w-full rounded-2xl border border-[#DFD2BA] bg-[#2B241E] p-4 font-mono text-[11px] leading-relaxed text-[#FFF3C4] focus:outline-none"
                  />
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5D7BC] bg-white px-6 py-4">
              <button
                type="button"
                onClick={onResetDefault}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#5E4D3E] hover:text-red-700"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Khôi phục bản mẫu</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[40px] cursor-pointer rounded-full border border-[#DFD2BA] bg-white px-4 py-2 text-xs font-bold text-[#5E4D3E] hover:bg-[#FAF6EC]"
                >
                  Đóng
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full bg-[#1C7C2C] px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#145920]"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>Lưu thay đổi</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
