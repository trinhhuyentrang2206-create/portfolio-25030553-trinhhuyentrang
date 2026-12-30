import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Camera,
  Coffee,
  Edit3,
  Music,
  Sparkles,
  Target,
} from 'lucide-react';
import { StudentProfile } from '../types/portfolio';
import { KineticText } from './KineticText';
import {
  CaterpillarSticker,
  GrassStampSeal,
  LeafDoodle,
  TinyHeart,
  WavyUnderline,
} from './Stickers';

interface AboutSectionProps {
  student: StudentProfile;
  selectedCardId: string | null;
  onSelectCard: (id: string | null) => void;
  onOpenProject: (projectId: string) => void;
  onJumpToProjects: () => void;
  onOpenEdit: () => void;
}

function HobbyIcon({ type }: { type: StudentProfile['hobbyNotes'][number]['icon'] }) {
  switch (type) {
    case 'book':
      return <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#9E5700]" />;
    case 'coffee':
      return <Coffee className="h-3.5 w-3.5 shrink-0 text-[#6E3B00]" />;
    case 'sparkles':
      return <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#1C7C2C]" />;
    case 'camera':
      return <Camera className="h-3.5 w-3.5 shrink-0 text-[#9E5700]" />;
    case 'music':
      return <Music className="h-3.5 w-3.5 shrink-0 text-[#9E5700]" />;
    default:
      return <Target className="h-3.5 w-3.5 shrink-0 text-[#1C7C2C]" />;
  }
}

export function AboutSection({
  student,
  selectedCardId,
  onSelectCard,
  onOpenProject,
  onJumpToProjects,
  onOpenEdit,
}: AboutSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showRealAvatar = Boolean(student.avatarUrl.trim()) && !imgFailed;

  return (
    <section id="about" className="scroll-mt-20 bg-cream-paper">
      {/* Main Warm Editorial Bio Band matching the attached reference */}
      <div className="relative overflow-hidden py-14 md:py-20">
        <TinyHeart className="pointer-events-none absolute top-14 left-[36%] hidden h-5 w-5 -rotate-12 opacity-80 lg:block" />
        <LeafDoodle className="pointer-events-none absolute bottom-12 left-[8%] hidden h-7 w-7 rotate-12 opacity-75 md:block" />

        <div className="mx-auto grid max-w-5xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12">
          {/* Left: Green Heading + Yellow Wavy Underline + Clean Bio */}
          <div className="lg:col-span-7">
            <div>
              <KineticText
                as="h2"
                className="font-retro-display text-[clamp(2.2rem,4.5vw,3.1rem)] leading-tight font-black text-[#1C7C2C]"
              >
                Giới thiệu
              </KineticText>
              <WavyUnderline className="mt-1 h-3 w-36" />
            </div>

            <div className="mt-6">
              <KineticText
                as="h3"
                className="text-2xl font-extrabold tracking-tight text-[#9E5700]"
              >
                {student.fullName}
              </KineticText>
              <p className="mt-1.5 text-xs font-semibold text-[#5E4D3E] sm:text-sm">
                <span>
                  MSSV: <span className="font-mono tabular-nums text-[#2B241E]">{student.studentId}</span>
                </span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>Ngành học: {student.major}</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>Lớp: {student.className}</span>
              </p>
            </div>

            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#2B241E]">
              {student.bio}
            </p>

            {/* Hobby interactive tags */}
            <div className="mt-5 flex flex-wrap gap-2">
              {student.hobbyNotes.slice(0, 4).map((note) => (
                <button
                  key={note.label}
                  type="button"
                  onClick={() => onSelectCard(`hobby-${note.label}`)}
                  data-selected={selectedCardId === `hobby-${note.label}`}
                  className="selectable-card flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DFD2BA] bg-white px-3 py-1.5 text-xs font-bold text-[#2B241E] shadow-xs"
                >
                  <HobbyIcon type={note.icon} />
                  <span>{note.label}</span>
                </button>
              ))}
            </div>

            {/* Goals & Purpose cards */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#E5D7BC] bg-white p-4 shadow-xs">
                <h4 className="text-sm font-extrabold text-[#9E5700]">
                  Mục tiêu học tập
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm leading-snug text-[#3D3127]">
                  {student.learningGoals.map((goal, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="font-mono text-xs font-bold text-[#1C7C2C]">
                        0{idx + 1}.
                      </span>
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <div className="rounded-2xl border border-[#CBE0C7] bg-[#F2F8F0] p-4">
                  <h4 className="text-sm font-extrabold text-[#145920]">
                    Mục tiêu Portfolio
                  </h4>
                  <p className="mt-1.5 text-sm leading-snug text-[#254428]">
                    {student.portfolioPurpose}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#EDD8A8] bg-[#FFF9E6] p-4">
                  <h4 className="text-sm font-extrabold text-[#7A4400]">
                    Định hướng cá nhân
                  </h4>
                  <p className="mt-1.5 text-sm leading-snug text-[#463119]">
                    {student.careerDirection}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-medium text-[#5E4D3E]">
                {student.university} · {student.semester}
              </span>
              <button
                type="button"
                onClick={onJumpToProjects}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full bg-[#9E5700] px-5 py-2 text-xs font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-[#7A4300] whitespace-nowrap shrink-0"
              >
                <span>Chuyển tới 6 Dự án</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Right: Tilted Washi-Taped 3×4 Personal Photo Card matching attached screenshot */}
          <div className="relative mx-auto flex w-full max-w-[300px] flex-col items-center pt-4 lg:col-span-5">
            {/* Cute green caterpillar sitting on top-left corner of the photo card */}
            <CaterpillarSticker className="animate-sticker-float absolute -top-1 left-2 z-20 h-6 w-12 -rotate-12 drop-shadow-xs" />

            {/* Translucent yellow washi tape strip holding the card */}
            <div
              className="washi-tape absolute top-1 left-1/2 z-20 h-6 w-24 -translate-x-1/2 -rotate-2 rounded-xs"
              aria-hidden="true"
            />

            <div className="w-full rotate-2 rounded-[22px] border-2 border-[#C79A61] bg-[#FFFDF8] p-3.5 shadow-[0_14px_30px_rgba(110,59,0,0.12)] transition-transform duration-200 hover:rotate-0">
              <div className="mb-2 flex items-center justify-between text-[11px] font-bold text-[#9E5700]">
                <span>Ảnh thẻ cá nhân</span>
                <span className="font-mono text-[#5E4D3E]">3 × 4</span>
              </div>

              <div className="relative overflow-hidden rounded-[16px] border-2 border-dashed border-[#D8B98E] bg-[#FAF6EC]">
                {showRealAvatar ? (
                  <img
                    src={student.avatarUrl}
                    alt={`Ảnh chân dung của ${student.fullName}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="aspect-[3/4] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[3/4] w-full flex-col items-center justify-center p-6 text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#D8B98E] bg-white text-[#9E5700] shadow-xs">
                      <Camera className="h-6 w-6" />
                    </div>
                    <p className="mt-4 text-sm font-extrabold text-[#2B241E]">
                      Chèn ảnh thẻ 3×4
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-[#5E4D3E]">
                      Nhấn nút bên dưới để dán URL ảnh chân dung thật của bạn
                    </p>
                    <button
                      type="button"
                      onClick={onOpenEdit}
                      className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C79A61] bg-white px-3.5 py-1.5 text-[11px] font-bold text-[#9E5700] shadow-xs transition-colors hover:bg-[#FFF5D9]"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      <span>Gắn ảnh thật</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Forest Green Botanical Stamp Seals Strip */}
      <div className="bg-forest-band px-4 py-7 text-white sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 md:flex-row">
          <div className="rounded-xl border border-[#F6D03E]/55 bg-[#145920]/75 px-4 py-2 text-sm font-bold text-[#FFF4C7] shadow-sm">
            <KineticText>Năng lực cốt lõi thể hiện trong Portfolio:</KineticText>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {student.stampSeals.map((seal) => (
              <GrassStampSeal
                key={seal.main}
                top={seal.top}
                main={seal.main}
                bottom={seal.bottom}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Competency Summary Row (Selectable elevated cards) */}
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-16">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold tracking-wide text-[#9E5700]">
              Tóm tắt năng lực số
            </p>
            <KineticText as="h3" className="mt-1 font-retro-display text-2xl font-black text-[#1C7C2C] sm:text-3xl">
              4 trụ cột năng lực nổi bật
            </KineticText>
            <WavyUnderline className="mt-1 h-2.5 w-28" />
          </div>
          <p className="text-xs font-medium text-[#5E4D3E]">
            Ấn vào từng ô để làm nổi bật hoặc mở thẳng bài tập minh chứng.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {student.competencies.map((comp, idx) => {
            const isSelected = selectedCardId === comp.id;
            return (
              <div
                key={comp.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelectCard(isSelected ? null : comp.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectCard(isSelected ? null : comp.id);
                  }
                }}
                data-selected={isSelected}
                className="selectable-card flex cursor-pointer flex-col justify-between rounded-2xl border-2 border-[#E5D7BC] bg-white p-5 shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E5700]"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-[#1C7C2C]">
                    0{idx + 1} · Trụ cột
                  </span>
                  <h4 className="mt-1.5 text-base font-extrabold text-[#2B241E]">
                    {comp.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#5E4D3E]">
                    {comp.summary}
                  </p>
                </div>

                {comp.targetProjectId && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenProject(comp.targetProjectId!);
                    }}
                    className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#9E5700] hover:text-[#6E3B00] whitespace-nowrap"
                  >
                    <span>{comp.evidenceLink}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
