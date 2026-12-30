import React from 'react';
import {
  Compass,
  Heart,
  Lightbulb,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { SummaryData } from '../types/portfolio';
import { KineticText } from './KineticText';
import { SparkleStar, WavyUnderline } from './Stickers';

interface SummarySectionProps {
  summary: SummaryData;
  selectedCardId: string | null;
  onSelectCard: (id: string | null) => void;
}

export function SummarySection({
  summary,
  selectedCardId,
  onSelectCard,
}: SummarySectionProps) {
  return (
    <section
      id="summary"
      className="scroll-mt-20 border-t border-[#E6DAC2] bg-cream-paper pt-14 pb-16 md:pt-20 md:pb-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#9E5700]">
              <SparkleStar className="h-4 w-4 shrink-0" />
              <span>Phần 3 · Tổng kết &amp; Phản tư học tập</span>
            </div>
            <KineticText
              as="h2"
              className="mt-2 block font-retro-display text-[clamp(2rem,4vw,2.9rem)] leading-[1.06] font-black text-[#1C7C2C]"
            >
              Tổng kết
            </KineticText>
            <WavyUnderline className="mt-1 h-3 w-36" />
            <p className="mt-3 text-sm font-semibold text-[#9E5700]">
              {summary.headline}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[22px] border-2 border-[#E5D7BC] bg-white p-6 shadow-xs">
              <div className="mb-2 flex items-center gap-2 text-sm font-extrabold text-[#9E5700]">
                <Heart className="h-4 w-4 shrink-0" />
                <span>Cảm nhận cá nhân sau học phần</span>
              </div>
              <p className="text-[15px] leading-relaxed text-[#2B241E]">
                {summary.personalReflection}
              </p>
            </div>
          </div>
        </div>

        {/* Core Knowledge */}
        <div className="mt-12">
          <KineticText as="h3" className="text-xl font-extrabold text-[#2B241E]">
            Kiến thức &amp; kỹ năng cốt lõi đã tiếp thu
          </KineticText>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {summary.coreKnowledge.map((item, idx) => {
              const id = `core-${idx}`;
              const isSelected = selectedCardId === id;
              return (
                <div
                  key={item.title}
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectCard(isSelected ? null : id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectCard(isSelected ? null : id);
                    }
                  }}
                  data-selected={isSelected}
                  className="selectable-card cursor-pointer rounded-2xl border-2 border-[#E5D7BC] bg-white p-5 shadow-xs"
                >
                  <span className="font-mono text-xs font-bold text-[#9E5700]">
                    0{idx + 1}
                  </span>
                  <h4 className="mt-1 text-base font-extrabold text-[#2B241E]">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#5E4D3E]">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Favorite Moments vs Challenges & Solutions */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div
            role="button"
            tabIndex={0}
            onClick={() =>
              onSelectCard(selectedCardId === 'sum-fav' ? null : 'sum-fav')
            }
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectCard(selectedCardId === 'sum-fav' ? null : 'sum-fav');
              }
            }}
            data-selected={selectedCardId === 'sum-fav'}
            className="selectable-card cursor-pointer rounded-[22px] border-2 border-[#E5D7BC] bg-white p-6 shadow-xs"
          >
            <div className="flex items-center gap-2 text-base font-extrabold text-[#9E5700]">
              <Lightbulb className="h-5 w-5 shrink-0" />
              <span>Những điểm tâm đắc nhất</span>
            </div>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#2B241E]">
              {summary.favoriteMoments.map((m, i) => (
                <li key={i} className="flex gap-3 rounded-xl bg-[#FCF6E8] p-3">
                  <span className="font-mono text-xs font-bold text-[#9E5700]">
                    0{i + 1}
                  </span>
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            role="button"
            tabIndex={0}
            onClick={() =>
              onSelectCard(selectedCardId === 'sum-chal' ? null : 'sum-chal')
            }
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectCard(selectedCardId === 'sum-chal' ? null : 'sum-chal');
              }
            }}
            data-selected={selectedCardId === 'sum-chal'}
            className="selectable-card selectable-card-meadow cursor-pointer rounded-[22px] border-2 border-[#C7DEC4] bg-white p-6 shadow-xs"
          >
            <div className="flex items-center gap-2 text-base font-extrabold text-[#1C7C2C]">
              <ShieldCheck className="h-5 w-5 shrink-0" />
              <span>Thách thức gặp phải &amp; cách vượt qua</span>
            </div>
            <div className="mt-4 space-y-3">
              {summary.challengesAndSolutions.map((row, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-[#DCEAD9] bg-[#F2F8F0] p-3 text-sm"
                >
                  <p className="font-bold text-[#2B241E]">{row.challenge}</p>
                  <p className="mt-1 leading-relaxed text-[#204523]">
                    Cách xử lý: {row.solution}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Self-Assessment Growth Chart */}
        <div className="mt-12 rounded-[22px] border-2 border-[#E5D7BC] bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#2B241E]">
                <TrendingUp className="h-4 w-4 text-[#1C7C2C]" />
                <span>Tự đánh giá sự trưởng thành</span>
              </div>
              <p className="mt-1 text-xs text-[#5E4D3E]">
                Mức độ tự tin trước môn học so với sau khi hoàn thành 6 bài tập (thang tự đánh giá 0–100%).
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs font-semibold text-[#5E4D3E]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E6D5B3]" />
                Trước môn học
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#1C7C2C]" />
                Sau 6 bài tập
              </span>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            {summary.growthDimensions.map((dim) => (
              <div key={dim.label}>
                <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2 text-sm">
                  <span className="font-bold text-[#2B241E]">{dim.label}</span>
                  <span className="font-mono text-xs font-semibold tabular-nums text-[#1C7C2C]">
                    {dim.before}% → {dim.after}% (+{dim.after - dim.before}%)
                  </span>
                </div>
                <div className="space-y-1.5">
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F5EFE1]">
                    <div
                      className="h-full rounded-full bg-[#E6D5B3]"
                      style={{ width: `${dim.before}%` }}
                    />
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-[#EAF5EA]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#1C7C2C] via-[#76AD42] to-[#F6D03E]"
                      style={{ width: `${dim.after}%` }}
                    />
                  </div>
                </div>
                <p className="mt-1 text-xs text-[#5E4D3E]">{dim.evidence}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Future Application Roadmap */}
        <div className="mt-12">
          <div className="flex items-center gap-2 text-sm font-extrabold text-[#9E5700]">
            <Compass className="h-4 w-4" />
            <span>Kế hoạch áp dụng trong tương lai</span>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {summary.futurePlan.map((step, i) => {
              const id = `plan-${i}`;
              const isSelected = selectedCardId === id;
              return (
                <div
                  key={step.title}
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectCard(isSelected ? null : id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectCard(isSelected ? null : id);
                    }
                  }}
                  data-selected={isSelected}
                  className="selectable-card cursor-pointer rounded-2xl border-2 border-[#E5D7BC] bg-white p-5 shadow-xs"
                >
                  <span className="font-mono text-xs font-bold text-[#1C7C2C]">
                    {step.horizon}
                  </span>
                  <h4 className="mt-1.5 text-base font-extrabold text-[#2B241E]">
                    {step.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#5E4D3E]">
                    {step.action}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
