import React from 'react';

/** Hand-drawn sliced apple sticker with white die-cut border */
export function SlicedAppleSticker({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 84" fill="none" className={className} aria-hidden="true">
      <circle cx="40" cy="46" r="27" fill="#FFFFFF" filter="url(#none)" />
      <path
        d="M40 16C44 9 53 7 58 11C55 18 47 21 40 18"
        fill="#5BAE42"
        stroke="#2E6B20"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M40 24V13" stroke="#6E3B00" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="40" cy="47" r="22" fill="#9E5700" stroke="#6E3B00" strokeWidth="2.5" />
      <circle cx="40" cy="47" r="16.5" fill="#E8BE82" stroke="#9E5700" strokeWidth="1.5" />
      <ellipse cx="35" cy="47" rx="2.6" ry="4.5" transform="rotate(-18 35 47)" fill="#4D2900" />
      <ellipse cx="45" cy="47" rx="2.6" ry="4.5" transform="rotate(18 45 47)" fill="#4D2900" />
      <path d="M38 56C39 58 41 58 42 56" stroke="#804700" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Cute mushroom sticker with tiny leaf & die-cut outline */
export function MushroomSticker({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 88" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 48C16 27 30 16 45 16C60 16 74 27 74 48C74 54 64 56 58 56V70C58 76 52 79 45 79C38 79 32 76 32 70V56C26 56 16 54 16 48Z"
        fill="#FFFFFF"
      />
      <path
        d="M35 49V66C35 71 39 73 45 73C51 73 55 71 55 66V49"
        fill="#FFF5E1"
        stroke="#9E5700"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21 47C21 31 32 22 45 22C58 22 69 31 69 47C69 51 58 52 45 52C32 52 21 51 21 47Z"
        fill="#FFF9EB"
        stroke="#9E5700"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <circle cx="35" cy="34" r="3.5" fill="#E8BE82" />
      <circle cx="51" cy="30" r="2.8" fill="#E8BE82" />
      <circle cx="55" cy="42" r="3.6" fill="#E8BE82" />
      <circle cx="31" cy="43" r="2" fill="#E8BE82" />
      <path
        d="M59 25C63 17 72 15 76 19C73 26 65 28 59 25Z"
        fill="#D5ECC8"
        stroke="#2F7A33"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Tiny green caterpillar sticker peeking under the logo or atop the photo frame */
export function CaterpillarSticker({ className = 'w-11 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 32" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="6" width="68" height="23" rx="11.5" fill="#FFFFFF" />
      <circle cx="15" cy="20" r="7" fill="#EBF8E4" stroke="#1C7C2C" strokeWidth="2.2" />
      <circle cx="26" cy="18" r="7.5" fill="#EBF8E4" stroke="#1C7C2C" strokeWidth="2.2" />
      <circle cx="37" cy="17" r="7.5" fill="#EBF8E4" stroke="#1C7C2C" strokeWidth="2.2" />
      <circle cx="48" cy="18" r="7.5" fill="#EBF8E4" stroke="#1C7C2C" strokeWidth="2.2" />
      <circle cx="58" cy="19" r="7" fill="#D5F0C5" stroke="#1C7C2C" strokeWidth="2.2" />
      <circle cx="60" cy="17.5" r="1.4" fill="#1C7C2C" />
      <circle cx="55.5" cy="18" r="1.2" fill="#1C7C2C" />
      <path d="M58 12L62 7" stroke="#1C7C2C" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M54 12L52 7" stroke="#1C7C2C" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/** Outlined sunny yellow sparkle star */
export function SparkleStar({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 3L24 16L37 20L24 24L20 37L16 24L3 20L16 16L20 3Z"
        fill="#F6D03E"
        stroke="#6E3B00"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Subtle pastel pink heart doodle */
export function TinyHeart({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 30" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 26C16 26 4 18.5 4 10.5C4 6.5 7.2 3.5 11 3.5C13.3 3.5 15.1 4.7 16 6.5C16.9 4.7 18.7 3.5 21 3.5C24.8 3.5 28 6.5 28 10.5C28 18.5 16 26 16 26Z"
        fill="#F9D5D3"
        stroke="#A46B66"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Delicate sage leaf doodle */
export function LeafDoodle({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M7 29C9 14 19 6 30 6C30 18 22 28 7 29Z"
        fill="#E6F4E1"
        stroke="#4B8E4E"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M9 27L26 10" stroke="#4B8E4E" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** Cute little document/certificate doodle */
export function NotePaperDoodle({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 38" fill="none" className={className} aria-hidden="true">
      <rect
        x="6"
        y="4"
        width="24"
        height="30"
        rx="4"
        fill="#F0F3FA"
        stroke="#7C8FB2"
        strokeWidth="1.8"
      />
      <path d="M11 12H25M11 18H25M11 24H19" stroke="#7C8FB2" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="24" cy="25" r="3" fill="#F6D03E" stroke="#9E5700" strokeWidth="1.3" />
    </svg>
  );
}

/** Hand-drawn sunny yellow wavy underline matching "Giới thiệu" in reference */
export function WavyUnderline({ className = 'w-36 h-3' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 14" fill="none" className={className} aria-hidden="true">
      <path
        d="M3 8C14 2 24 12 36 7C48 2 58 12 70 7C82 2 92 12 104 7C116 2 126 12 138 7C150 2 160 12 177 6"
        stroke="#F6D03E"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Cute curved hand-drawn arrow pointing down toward content */
export function CurvedArrow({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 44" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 6C20 10 26 22 25 36M25 36L19 29M25 36L32 30"
        stroke="#9E5700"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Circular botanical stamp seal sitting along the green summary band */
export function GrassStampSeal({
  top,
  main,
  bottom,
}: {
  top: string;
  main: string;
  bottom: string;
}) {
  return (
    <div className="relative flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-full border-2 border-[#FFF4C7] bg-[#145920]/75 p-2 text-center text-white shadow-sm">
      <div className="flex h-full w-full flex-col items-center justify-center rounded-full border border-dashed border-[#F6D03E]/80 px-1">
        <span className="text-[9px] font-semibold tracking-wider text-[#FFF4C7]">{top}</span>
        <span className="mt-0.5 text-[11px] font-extrabold leading-tight tracking-tight text-white">
          {main}
        </span>
        <span className="mt-0.5 font-mono text-[9px] text-white/85">{bottom}</span>
      </div>
    </div>
  );
}

/** Bespoke warm stationery inline SVG artwork for each of the 6 projects (zero broken images) */
export function ProjectArtwork({ projectId }: { projectId: string }) {
  switch (projectId) {
    case 'bai-1':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFF6D6] via-[#F9EAC6] to-[#EAD7B0] p-4">
          <div className="w-full max-w-[230px] rounded-2xl border-2 border-[#C79A61]/45 bg-white/95 p-3 shadow-sm">
            <div className="mb-2 flex items-center gap-1.5 border-b border-[#EFE3C8] pb-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#F6D03E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#1C7C2C]" />
              <span className="ml-1 truncate font-mono text-[10px] font-semibold text-[#9E5700]">
                2026_CNS_AI/
              </span>
            </div>
            <div className="space-y-1.5 font-mono text-[10px] text-[#2B241E]">
              <div className="flex items-center justify-between rounded-lg bg-[#FCF5E5] px-2 py-1">
                <span>00_DeCuong</span>
                <span className="text-[#9E5700]">PDF</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#EAF5EA] px-2 py-1">
                <span>02_BaiTapCaNhan</span>
                <span className="text-[#1C7C2C]">5 mục</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#FCF5E5] px-2 py-1">
                <span>04_MinhChung</span>
                <span className="text-[#9E5700]">Public</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#F5F1E8] px-2 py-1 text-[#5E4D3E]">
                <span>99_Archive</span>
                <span>ISO</span>
              </div>
            </div>
          </div>
        </div>
      );
    case 'bai-2':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#EAF5E4] via-[#D8ECD0] to-[#B7D9A8] p-4">
          <div className="w-full max-w-[240px] rounded-2xl border-2 border-[#1C7C2C]/25 bg-white/95 p-3 shadow-sm">
            <div className="rounded-lg border border-[#1C7C2C]/35 bg-[#F2F9EF] px-2.5 py-1.5 font-mono text-[10px] text-[#145920]">
              site:edu.vn filetype:pdf &quot;AI&quot;
            </div>
            <div className="mt-2.5 grid grid-cols-5 gap-1 text-center font-mono text-[9px] font-bold">
              {['C', 'R', 'A', 'A', 'P'].map((letter, idx) => (
                <div
                  key={`${letter}-${idx}`}
                  className={`rounded-md py-1.5 ${
                    idx % 2 === 0 ? 'bg-[#1C7C2C] text-white' : 'bg-[#F6D03E] text-[#2B241E]'
                  }`}
                >
                  {letter}
                </div>
              ))}
            </div>
            <div className="mt-2 flex items-center justify-between text-[10px] font-semibold text-[#145920]">
              <span>6 toán tử nâng cao</span>
              <span className="font-mono">-94% nhiễu</span>
            </div>
          </div>
        </div>
      );
    case 'bai-3':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#FCF2D9] via-[#F6E1B5] to-[#E5BE7A] p-4">
          <div className="grid w-full max-w-[245px] grid-cols-2 gap-2">
            <div className="rounded-xl border border-[#C79A61]/40 bg-white/85 p-2.5 text-[10px]">
              <div className="font-semibold text-[#5E4D3E]">Prompt cũ</div>
              <p className="mt-1 leading-snug text-[#5E4D3E]/85">&quot;Tóm tắt bài này giúp tôi&quot;</p>
              <div className="mt-2 h-1.5 w-3/5 rounded bg-[#E7D8BD]" />
            </div>
            <div className="rounded-xl border-2 border-[#9E5700] bg-white p-2.5 text-[10px] shadow-sm">
              <div className="font-bold text-[#9E5700]">Prompt RTCF</div>
              <p className="mt-1 leading-snug font-medium text-[#2B241E]">
                Vai trò · Ngữ cảnh · Bảng 3 cột · Giới hạn từ
              </p>
              <div className="mt-2 flex gap-1">
                <span className="h-1.5 w-2/5 rounded bg-[#1C7C2C]" />
                <span className="h-1.5 w-2/5 rounded bg-[#F6D03E]" />
              </div>
            </div>
          </div>
        </div>
      );
    case 'bai-4':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#E9F5E3] via-[#D8EACA] to-[#F4E6BE] p-4">
          <div className="grid w-full max-w-[245px] grid-cols-3 gap-1.5 rounded-2xl border border-[#1C7C2C]/20 bg-white/95 p-2.5 shadow-sm">
            {[
              { head: 'Cần làm', color: 'bg-[#FFF5D1]', bars: [85, 60] },
              { head: 'Đang làm', color: 'bg-[#F8EFE0]', bars: [95, 70] },
              { head: 'Xong', color: 'bg-[#E5F4E2]', bars: [90, 90, 75] },
            ].map((col) => (
              <div key={col.head} className="rounded-lg bg-[#FCFBF7] p-1.5">
                <div className="mb-1.5 text-[9px] font-bold text-[#145920]">{col.head}</div>
                <div className="space-y-1">
                  {col.bars.map((w, i) => (
                    <div
                      key={i}
                      className={`flex h-4 items-center rounded px-1 ${col.color}`}
                    >
                      <span
                        className="h-1.5 rounded-full bg-[#9E5700]/65"
                        style={{ width: `${w}%` }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    case 'bai-5':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFF4CC] via-[#F7E3AE] to-[#CBE3C2] p-4">
          <div className="flex w-full max-w-[240px] items-center gap-2.5 rounded-2xl border-2 border-[#C79A61]/45 bg-white/95 p-3 shadow-sm">
            <div className="flex h-20 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-gradient-to-b from-[#B3660A] to-[#7D4300] p-1.5 text-center text-white">
              <span className="font-retro-italic text-lg leading-none">5’</span>
              <span className="mt-1 text-[8px] font-bold leading-tight">KIỂM CHỨNG</span>
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="text-[11px] font-extrabold text-[#2B241E]">Chiến dịch số</div>
              <div className="text-[10px] leading-snug text-[#5E4D3E]">
                Poster &amp; kịch bản 60s phối hợp AI + biên tập tay
              </div>
              <div className="pt-0.5 font-mono text-[9px] font-semibold text-[#1C7C2C]">
                Gemini · Canva · CapCut
              </div>
            </div>
          </div>
        </div>
      );
    default:
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#F4E6C5] via-[#E4EEDB] to-[#C8DFBC] p-4">
          <div className="w-full max-w-[235px] rounded-2xl border-2 border-[#9E5700]/25 bg-white/95 p-3 shadow-sm">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[11px] font-extrabold text-[#9E5700]">7 Nguyên tắc AI</span>
              <span className="font-mono text-[10px] font-bold text-[#1C7C2C]">UNESCO</span>
            </div>
            <div className="grid grid-cols-7 gap-1">
              {['01', '02', '03', '04', '05', '06', '07'].map((n, i) => (
                <div
                  key={n}
                  className={`flex h-8 items-center justify-center rounded-md font-mono text-[10px] font-bold ${
                    i % 2 === 0 ? 'bg-[#9E5700] text-white' : 'bg-[#1C7C2C] text-white'
                  }`}
                >
                  {n}
                </div>
              ))}
            </div>
            <div className="mt-2 text-[10px] font-medium text-[#5E4D3E]">
              Minh bạch · Kiểm chứng · Bảo mật
            </div>
          </div>
        </div>
      );
  }
}
