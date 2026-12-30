import React from 'react';
import { ArrowDownRight, ClipboardCheck, FolderOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import { KineticText } from './KineticText';
import {
  CurvedArrow,
  LeafDoodle,
  MushroomSticker,
  NotePaperDoodle,
  SlicedAppleSticker,
  SparkleStar,
  TinyHeart,
} from './Stickers';

interface HeroSectionProps {
  studentName: string;
  major: string;
  courseName: string;
  completedCount: number;
  totalCount: number;
  onJumpToProjects: () => void;
  onOpenRubric: () => void;
}

export function HeroSection({
  studentName,
  major,
  courseName,
  completedCount,
  totalCount,
  onJumpToProjects,
  onOpenRubric,
}: HeroSectionProps) {
  const progressPct = Math.round((completedCount / Math.max(totalCount, 1)) * 100);

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-cream-paper pt-12 pb-14 md:pt-20 md:pb-20"
    >
      {/* Floating cute stationery doodles echoing the attached reference */}
      <SparkleStar className="animate-sticker-float pointer-events-none absolute top-6 left-[7%] h-5 w-5 opacity-80 sm:h-6 sm:w-6" />
      <SlicedAppleSticker className="animate-sticker-float pointer-events-none absolute top-14 left-[13%] hidden h-16 w-16 -rotate-12 drop-shadow-sm sm:block md:h-20 md:w-20" />
      <NotePaperDoodle className="pointer-events-none absolute top-44 left-[6%] hidden h-8 w-8 -rotate-6 opacity-80 md:block" />
      <SparkleStar className="animate-sticker-float pointer-events-none absolute top-16 right-[15%] h-7 w-7 rotate-12 sm:h-8 sm:w-8" />
      <SparkleStar className="pointer-events-none absolute top-24 right-[8%] hidden h-4 w-4 opacity-75 sm:block" />
      <TinyHeart className="pointer-events-none absolute top-36 right-[5%] hidden h-6 w-6 -rotate-12 sm:block" />
      <LeafDoodle className="pointer-events-none absolute top-36 right-[2%] hidden h-7 w-7 rotate-12 sm:block" />
      <MushroomSticker className="animate-sticker-float pointer-events-none absolute right-[16%] bottom-8 hidden h-16 w-16 rotate-6 drop-shadow-sm md:block md:h-20 md:w-20" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Course subtitle line directly above the centerpiece wordmark */}
          <p className="text-sm font-semibold text-[#3C3128] sm:text-base">
            <KineticText>{courseName}</KineticText>
          </p>

          {/* Iconic Caramel Brown "Portfolio 2026" Sticker Wordmark */}
          <div className="relative mt-4 inline-flex flex-wrap items-baseline justify-center gap-x-3 select-none sm:gap-x-4">
            <KineticText
              as="h1"
              className="relative inline-block font-retro-display text-[clamp(3.3rem,10.5vw,6.1rem)] leading-[0.95] font-black text-caramel-sticker"
              ariaLabel={`Portfolio 2026 — ${studentName}`}
            >
              <span className="inline-block -rotate-2">P</span>
              <span className="inline-block rotate-1">o</span>
              <span className="inline-block -rotate-2">r</span>
              <span className="inline-block rotate-1">t</span>
              <span className="inline-block -rotate-2">f</span>
              <span className="inline-block rotate-2">o</span>
              <span className="inline-block -rotate-1">l</span>
              <span className="relative inline-block rotate-2">
                i
                <SparkleStar className="pointer-events-none absolute -top-1 left-1/2 h-4 w-4 -translate-x-1/2 sm:h-5 sm:w-5" />
              </span>
              <span className="inline-block -rotate-2">o</span>
            </KineticText>

            <span className="inline-block rotate-3 font-retro-display text-[clamp(1.6rem,4vw,2.6rem)] font-black tabular-nums text-[#9E5700]">
              2026
            </span>
          </div>

          {/* Cute hand-drawn arrow peeking down like the reference screenshot */}
          <div className="mt-2 flex justify-center">
            <CurvedArrow className="h-9 w-9 text-[#9E5700]" />
          </div>

          {/* Quiet metadata summary line */}
          <p className="mt-2 text-xs font-semibold text-[#5E4D3E] sm:text-sm">
            <span>{studentName}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>{major}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span className="font-mono tabular-nums text-[#1C7C2C]">
              {completedCount}/{totalCount} bài hoàn thành
            </span>
          </p>

          {/* Warm minimalist progress bar */}
          <div className="mx-auto mt-6 max-w-md">
            <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-[#5E4D3E]">
              <span>Tiến độ hoàn thiện 6 bài tập (Mức 4)</span>
              <span className="font-mono tabular-nums text-[#1C7C2C]">{progressPct}%</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full border border-[#DFD2BA] bg-white shadow-inner">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#1C7C2C] via-[#76AD42] to-[#F6D03E] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Clean primary & secondary CTAs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onJumpToProjects}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#1C7C2C] px-6 py-2.5 text-sm font-bold text-white shadow-[0_4px_0_#11501C] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0.5 whitespace-nowrap shrink-0"
            >
              <FolderOpen className="h-4 w-4 shrink-0" />
              <span>Xem 6 dự án</span>
              <ArrowDownRight className="h-4 w-4 shrink-0" />
            </button>
            <button
              type="button"
              onClick={onOpenRubric}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border-2 border-[#C79A61] bg-white px-5 py-2.5 text-sm font-bold text-[#9E5700] shadow-xs transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#FFF8E6] whitespace-nowrap shrink-0"
            >
              <ClipboardCheck className="h-4 w-4 shrink-0 text-[#1C7C2C]" />
              <span>Rubric Checklist</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
