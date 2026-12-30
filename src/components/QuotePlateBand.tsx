import React, { useState } from 'react';
import { KineticText } from './KineticText';
import { LeafDoodle, SparkleStar } from './Stickers';

interface KeycapMotto {
  id: string;
  label: string;
  isHeart?: boolean;
  tone: 'white' | 'accent';
  posClass: string;
  rotateClass: string;
  quotePrefix: string;
  quoteAccent: string;
  quoteSuffix: string;
  attribution: string;
}

const KEYCAPS: KeycapMotto[] = [
  {
    id: 'so',
    label: 'Tư duy',
    tone: 'white',
    posClass: 'top-[13%] left-[12%]',
    rotateClass: '-rotate-12',
    quotePrefix: 'Tổ chức tệp khoa học là ',
    quoteAccent: 'bước đầu tiên',
    quoteSuffix: ' để làm chủ tri thức trong kỷ nguyên số.',
    attribution: 'Bài 1 · Nền tảng quản trị dữ liệu',
  },
  {
    id: 'hoc',
    label: 'Kiểm chứng',
    tone: 'white',
    posClass: 'top-[13%] right-[12%]',
    rotateClass: 'rotate-12',
    quotePrefix: 'Giữa biển thông tin rộng lớn, ',
    quoteAccent: 'đánh giá nguồn tin',
    quoteSuffix: ' giúp ta tách biệt tri thức thật khỏi nhiễu.',
    attribution: 'Bài 2 · Khung CRAAP & >4 toán tử',
  },
  {
    id: 'ai',
    label: 'AI',
    tone: 'white',
    posClass: 'top-[42%] left-[37%]',
    rotateClass: '-rotate-3',
    quotePrefix: 'Chất lượng câu trả lời từ AI phản chiếu ',
    quoteAccent: 'độ sắc nét',
    quoteSuffix: ' trong cách con người đặt vấn đề.',
    attribution: 'Bài 3 · Kỹ thuật viết Prompt RTCF',
  },
  {
    id: 'heart',
    label: '♥',
    isHeart: true,
    tone: 'accent',
    posClass: 'bottom-[24%] left-[15%]',
    rotateClass: '-rotate-6',
    quotePrefix: 'Công nghệ phát triển nhanh, nhưng ',
    quoteAccent: 'liêm chính & trách nhiệm',
    quoteSuffix: ' mới tạo nên giá trị bền vững.',
    attribution: 'Bài 6 · Đạo đức AI lấy con người làm trung tâm',
  },
  {
    id: 'tao',
    label: 'Sáng tạo',
    tone: 'accent',
    posClass: 'bottom-[15%] right-[15%]',
    rotateClass: 'rotate-6',
    quotePrefix: 'Khi kết hợp công cụ số và gu thẩm mỹ, ',
    quoteAccent: 'mỗi bài tập nhỏ',
    quoteSuffix: ' đều trở thành một sản phẩm đáng tự hào.',
    attribution: 'Bài 5 · AI hỗ trợ sáng tạo nội dung',
  },
];

export function QuotePlateBand() {
  const [selectedId, setSelectedId] = useState<string>('ai');
  const current = KEYCAPS.find((k) => k.id === selectedId) ?? KEYCAPS[2];

  return (
    <section className="relative overflow-hidden border-y border-[#E9DEC8] bg-[#F7F1E3] py-12 md:py-16">
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 sm:px-6 md:grid-cols-12">
        {/* Left: Cream Gingham Ceramic Plate with 5 Interactive 3D Keycaps */}
        <div className="relative mx-auto flex items-center justify-center md:col-span-5">
          <SparkleStar className="pointer-events-none absolute -top-2 left-3 z-20 h-8 w-8 -rotate-12" />
          <LeafDoodle className="pointer-events-none absolute -right-1 bottom-2 z-20 h-9 w-9 rotate-12" />

          <div className="relative h-[265px] w-[265px] rounded-full border border-[#E5D7BC] bg-white p-3.5 shadow-[0_14px_28px_rgba(110,59,0,0.12)] sm:h-[300px] sm:w-[300px]">
            <div className="bg-gingham-cream flex h-full w-full items-center justify-center rounded-full border-2 border-[#E3C878]/65 p-7">
              <div className="relative h-full w-full rounded-full border border-[#E7DEC9] bg-gradient-to-br from-[#FFFCF5] to-[#F4ECDA] shadow-inner" />
            </div>

            {KEYCAPS.map((cap) => {
              const active = selectedId === cap.id;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setSelectedId(cap.id)}
                  aria-pressed={active}
                  title={`Nhấn để xem thông điệp: ${cap.label}`}
                  className={`absolute ${cap.posClass} ${cap.rotateClass} flex h-[60px] w-[60px] cursor-pointer items-center justify-center rounded-xl border-2 px-1 text-center font-sans text-xs font-extrabold transition-all duration-200 sm:h-[66px] sm:w-[66px] ${
                    cap.tone === 'accent'
                      ? active
                        ? 'z-20 -translate-y-2 scale-110 border-[#145920] bg-[#1C7C2C] text-white shadow-[0_7px_0_#0F4217,0_14px_20px_rgba(28,124,44,0.22)]'
                        : 'border-[#C79A61] bg-gradient-to-b from-[#FFE680] to-[#F6D03E] text-[#6E3B00] shadow-[0_5px_0_#BA8A1E] hover:-translate-y-1'
                      : active
                        ? 'z-20 -translate-y-2 scale-110 border-[#9E5700] bg-[#9E5700] text-white shadow-[0_7px_0_#6E3B00,0_14px_20px_rgba(110,59,0,0.22)]'
                        : 'border-[#DDD2BC] bg-gradient-to-b from-white to-[#F2ECE0] text-[#2B241E] shadow-[0_5px_0_#C9BCA2] hover:-translate-y-1'
                  }`}
                >
                  <span className={cap.isHeart ? 'text-xl leading-none' : 'leading-tight'}>
                    {cap.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Warm Stationery Quote */}
        <div className="text-center md:col-span-7 md:text-left">
          <p className="inline-block rounded-full border border-[#E5C97B] bg-[#FFF8DC] px-3.5 py-1 text-xs font-bold text-[#9E5700]">
            <KineticText>Chạm vào từng phím trên đĩa để đổi triết lý học tập</KineticText>
          </p>

          <blockquote className="mt-4">
            <p className="text-balance font-retro-display text-[clamp(1.6rem,3.4vw,2.4rem)] leading-[1.18] font-extrabold text-[#2B241E]">
              <span className="mr-1 font-retro-italic text-[1.15em] text-[#9E5700]">“</span>
              <KineticText>{current.quotePrefix}</KineticText>
              <span className="font-retro-italic font-black text-[#1C7C2C]">
                {current.quoteAccent}
              </span>
              <KineticText>{current.quoteSuffix}</KineticText>
              <span className="ml-1 font-retro-italic text-[1.15em] text-[#9E5700]">”</span>
            </p>
            <footer className="mt-4 text-sm font-bold text-[#9E5700]">
              — {current.attribution}
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
