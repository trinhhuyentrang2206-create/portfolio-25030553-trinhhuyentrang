import React, { useEffect } from 'react';
import { ArrowRight, Check, ClipboardCheck, RotateCcw, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { RubricCriterion, SectionId } from '../types/portfolio';
import { KineticText } from './KineticText';

interface RubricDrawerProps {
  open: boolean;
  criteria: RubricCriterion[];
  checkedMap: Record<string, boolean>;
  onToggle: (id: string) => void;
  onResetAll: () => void;
  onJump: (section: SectionId, projectId?: string) => void;
  onClose: () => void;
}

export function RubricDrawer({
  open,
  criteria,
  checkedMap,
  onToggle,
  onResetAll,
  onJump,
  onClose,
}: RubricDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const totalMax = criteria.reduce((sum, c) => sum + c.maxPoints, 0);
  const currentScore = criteria.reduce(
    (sum, c) => sum + (checkedMap[c.id] ? c.maxPoints : 0),
    0
  );
  const checkedCount = criteria.filter((c) => checkedMap[c.id]).length;
  const pct = Math.round((currentScore / Math.max(totalMax, 1)) * 100);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="rubric-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#2B241E]/60 backdrop-blur-xs"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Rubric Checklist 8 tiêu chí"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="flex h-full w-full max-w-lg flex-col bg-[#FCF9F2] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="border-b border-[#E5D7BC] bg-gradient-to-r from-[#FFF0BE] to-[#FFF5D6] px-6 py-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#9E5700]">
                    <ClipboardCheck className="h-4 w-4" />
                    <span>Tự kiểm tra trước khi nộp</span>
                  </div>
                  <KineticText as="h2" className="mt-1 text-2xl font-extrabold text-[#2B241E]">
                    Rubric Checklist · 8 tiêu chí
                  </KineticText>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#2B241E] shadow-sm hover:bg-[#2B241E] hover:text-white"
                  aria-label="Đóng Rubric Checklist"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Live score bar */}
              <div className="mt-4 rounded-2xl bg-white/95 p-4 shadow-sm">
                <div className="flex items-baseline justify-between gap-2">
                  <div>
                    <span className="text-xs font-semibold text-[#5E4D3E]">
                      Điểm tự đánh giá Mức 4
                    </span>
                    <div className="font-mono text-2xl font-extrabold tabular-nums text-[#9E5700]">
                      {currentScore.toFixed(2)} / {totalMax.toFixed(2)}
                    </div>
                  </div>
                  <div className="text-right text-xs font-bold text-[#145920]">
                    <span className="tabular-nums">
                      {checkedCount}/{criteria.length} tiêu chí đạt
                    </span>
                    <div className="font-mono text-[11px] text-[#5E4D3E]">{pct}% sẵn sàng</div>
                  </div>
                </div>
                <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#F3E9D2]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#1C7C2C] to-[#9E5700] transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Criteria List */}
            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              {criteria.map((item) => {
                const checked = Boolean(checkedMap[item.id]);
                return (
                  <div
                    key={item.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => onToggle(item.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onToggle(item.id);
                      }
                    }}
                    data-selected={checked}
                    className={`selectable-card cursor-pointer rounded-2xl border-2 p-4 ${
                      checked
                        ? 'selectable-card-meadow border-[#1C7C2C] bg-[#EAF5EA]'
                        : 'border-[#E5D7BC] bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition-colors ${
                          checked
                            ? 'border-[#1C7C2C] bg-[#1C7C2C] text-white'
                            : 'border-[#9E5700]/40 bg-white text-transparent'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-[#9E5700]">
                            {item.code}
                          </span>
                          <span className="font-mono text-xs font-bold tabular-nums text-[#145920]">
                            {item.maxPoints.toFixed(2)} đ
                          </span>
                        </div>
                        <h3 className="mt-0.5 text-sm font-extrabold text-[#2B241E]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#5E4D3E]">
                          {item.level4Description}
                        </p>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onJump(item.targetSection, item.targetProjectId);
                            onClose();
                          }}
                          className="mt-2.5 inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-[#9E5700] hover:underline"
                        >
                          <span>Kiểm tra mục này</span>
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between gap-3 border-t border-[#E5D7BC] bg-white px-6 py-4">
              <button
                type="button"
                onClick={onResetAll}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#5E4D3E] hover:text-[#9E5700]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Bỏ chọn tất cả</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[40px] cursor-pointer rounded-full bg-[#2B241E] px-5 py-2 text-xs font-bold text-white hover:bg-[#9E5700]"
              >
                Đóng bảng kiểm
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
