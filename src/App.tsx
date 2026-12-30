/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { DEFAULT_PORTFOLIO_CONFIG } from './data/portfolioData';
import { PortfolioConfig, SectionId } from './types/portfolio';
import { KineticText } from './components/KineticText';
import { CaterpillarSticker } from './components/Stickers';
import { HeroSection } from './components/HeroSection';
import { QuotePlateBand } from './components/QuotePlateBand';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SummarySection } from './components/SummarySection';
import { ProjectModal } from './components/ProjectModal';
import { RubricDrawer } from './components/RubricDrawer';
import { EditConfigModal } from './components/EditConfigModal';

const CONFIG_STORAGE_KEY = 'digital_portfolio_config_v2';
const RUBRIC_STORAGE_KEY = 'digital_portfolio_rubric_v1';

function loadSavedConfig(): PortfolioConfig {
  try {
    const raw = window.localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_CONFIG;
    const parsed = JSON.parse(raw) as PortfolioConfig;
    if (parsed && parsed.student && Array.isArray(parsed.projects)) {
      return parsed;
    }
  } catch {
    // Fallback safely to bundled seed config
  }
  return DEFAULT_PORTFOLIO_CONFIG;
}

function loadSavedRubric(): Record<string, boolean> {
  const defaults: Record<string, boolean> = {};
  DEFAULT_PORTFOLIO_CONFIG.rubric.forEach((c) => {
    defaults[c.id] = c.defaultChecked;
  });
  try {
    const raw = window.localStorage.getItem(RUBRIC_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Record<string, boolean>;
    if (parsed && typeof parsed === 'object') {
      return { ...defaults, ...parsed };
    }
  } catch {
    // Fallback safely
  }
  return defaults;
}

export default function App() {
  const [config, setConfig] = useState<PortfolioConfig>(() => loadSavedConfig());
  const [rubricChecked, setRubricChecked] = useState<Record<string, boolean>>(() =>
    loadSavedRubric()
  );
  const [activeSection, setActiveSection] = useState<SectionId>('about');
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>('bai-1');
  const [modalProjectId, setModalProjectId] = useState<string | null>(null);
  const [modalInitialTab, setModalInitialTab] = useState<'content' | 'pdf'>('content');
  const [rubricOpen, setRubricOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editFocusProjectId, setEditFocusProjectId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const sectionIds: SectionId[] = ['about', 'projects', 'summary'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      let current: SectionId = 'about';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = useCallback((id: SectionId) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenProject = useCallback(
    (projectId: string, tab: 'content' | 'pdf' = 'content') => {
      setSelectedProjectId(projectId);
      setModalInitialTab(tab);
      setModalProjectId(projectId);
    },
    []
  );

  const handleEditProject = useCallback((projectId?: string) => {
    setModalProjectId(null);
    setEditFocusProjectId(projectId ?? null);
    setEditOpen(true);
  }, []);

  const handleSaveConfig = useCallback((next: PortfolioConfig) => {
    setConfig(next);
    try {
      window.localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
  }, []);

  const handleResetDefaultConfig = useCallback(() => {
    setConfig(DEFAULT_PORTFOLIO_CONFIG);
    try {
      window.localStorage.removeItem(CONFIG_STORAGE_KEY);
    } catch {
      // Ignore
    }
    setEditOpen(false);
  }, []);

  const handleToggleRubric = useCallback((id: string) => {
    setRubricChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        window.localStorage.setItem(RUBRIC_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const handleResetRubric = useCallback(() => {
    const empty: Record<string, boolean> = {};
    config.rubric.forEach((c) => {
      empty[c.id] = false;
    });
    setRubricChecked(empty);
    try {
      window.localStorage.setItem(RUBRIC_STORAGE_KEY, JSON.stringify(empty));
    } catch {
      // Ignore
    }
  }, [config.rubric]);

  const handleRubricJump = useCallback(
    (section: SectionId, projectId?: string) => {
      scrollToSection(section);
      if (projectId) {
        window.setTimeout(() => {
          handleOpenProject(projectId, 'content');
        }, 280);
      }
    },
    [scrollToSection, handleOpenProject]
  );

  const activeModalProject =
    config.projects.find((p) => p.id === modalProjectId) ?? null;

  const completedCount = config.projects.filter((p) => p.completed).length;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FCF9F2] text-[#2B241E]">
        {/* Crisp Minimal Header with thin bottom hairline matching attached screenshot */}
        <header className="sticky top-0 z-40 border-b border-[#2B241E] bg-[#FFFEFB]/95 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
            {/* Zone 1: Caramel "Portfolio" wordmark with tiny green caterpillar peeking below */}
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="relative flex flex-col items-start whitespace-nowrap shrink-0"
            >
              <KineticText className="font-retro-display text-xl font-black text-[#9E5700]">
                Portfolio
              </KineticText>
              <CaterpillarSticker className="-mt-1 ml-0.5 h-3.5 w-8 opacity-90" />
            </a>

            {/* Zone 2: Clean single-line navigation links with sunny yellow active underline */}
            <nav
              aria-label="Điều hướng chính"
              className="hidden items-center gap-7 text-sm font-bold text-[#2B241E] md:flex"
            >
              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className={`cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#9E5700] ${
                  activeSection === 'about'
                    ? 'text-[#9E5700] underline decoration-[#F6D03E] decoration-[3px] underline-offset-8'
                    : ''
                }`}
              >
                <KineticText>Giới thiệu</KineticText>
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className={`cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#9E5700] ${
                  activeSection === 'projects'
                    ? 'text-[#9E5700] underline decoration-[#F6D03E] decoration-[3px] underline-offset-8'
                    : ''
                }`}
              >
                <KineticText>Dự án</KineticText>
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('summary')}
                className={`cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#9E5700] ${
                  activeSection === 'summary'
                    ? 'text-[#9E5700] underline decoration-[#F6D03E] decoration-[3px] underline-offset-8'
                    : ''
                }`}
              >
                <KineticText>Tổng kết</KineticText>
              </button>
              <button
                type="button"
                onClick={() => setRubricOpen(true)}
                className="cursor-pointer whitespace-nowrap shrink-0 text-[#1C7C2C] transition-colors hover:text-[#145920]"
              >
                <KineticText>Rubric</KineticText>
              </button>
            </nav>

            {/* Zone 3: Single Primary Action (+ mobile menu trigger) */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleEditProject()}
                className="hidden min-h-[38px] cursor-pointer items-center rounded-full border border-[#C79A61] bg-[#FFF8E2] px-4 py-1.5 text-xs font-bold text-[#9E5700] transition-colors hover:bg-[#9E5700] hover:text-white sm:inline-flex whitespace-nowrap shrink-0"
              >
                Gắn minh chứng
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#DFD2BA] text-[#2B241E] md:hidden"
                aria-label="Mở menu điều hướng"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="border-t border-[#E6DAC2] bg-[#FFFEFB] px-4 py-3 md:hidden">
              <div className="flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollToSection('about')}
                  className="min-h-[44px] w-full rounded-xl px-3 text-left text-sm font-bold text-[#2B241E] hover:bg-[#FFF8E2]"
                >
                  Giới thiệu
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="min-h-[44px] w-full rounded-xl px-3 text-left text-sm font-bold text-[#2B241E] hover:bg-[#FFF8E2]"
                >
                  Dự án (6 bài tập)
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('summary')}
                  className="min-h-[44px] w-full rounded-xl px-3 text-left text-sm font-bold text-[#2B241E] hover:bg-[#FFF8E2]"
                >
                  Tổng kết
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setRubricOpen(true);
                  }}
                  className="min-h-[44px] w-full rounded-xl px-3 text-left text-sm font-bold text-[#1C7C2C] hover:bg-[#EAF5EA]"
                >
                  Rubric Checklist (10 điểm)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleEditProject();
                  }}
                  className="mt-1 min-h-[44px] w-full rounded-full bg-[#9E5700] px-4 text-center text-sm font-bold text-white"
                >
                  Chỉnh sửa / Gắn link minh chứng
                </button>
              </div>
            </div>
          )}
        </header>

        <main>
          <HeroSection
            studentName={config.student.fullName}
            major={config.student.major}
            courseName={config.courseName}
            completedCount={completedCount}
            totalCount={config.projects.length}
            onJumpToProjects={() => scrollToSection('projects')}
            onOpenRubric={() => setRubricOpen(true)}
          />

          <AboutSection
            student={config.student}
            selectedCardId={selectedCardId}
            onSelectCard={setSelectedCardId}
            onOpenProject={(id) => handleOpenProject(id, 'content')}
            onJumpToProjects={() => scrollToSection('projects')}
            onOpenEdit={() => handleEditProject()}
          />

          <QuotePlateBand />

          <ProjectsSection
            projects={config.projects}
            selectedProjectId={selectedProjectId}
            onSelectCard={(id) => setSelectedProjectId(id)}
            onOpenProject={(id) => handleOpenProject(id, 'content')}
            onEditProject={(id) => handleEditProject(id)}
          />

          <SummarySection
            summary={config.summary}
            selectedCardId={selectedCardId}
            onSelectCard={setSelectedCardId}
          />
        </main>

        {/* Clean Forest Green Footer */}
        <footer className="bg-forest-band px-4 py-10 text-white sm:px-6">
          <div className="mx-auto flex max-w-5xl flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="font-retro-display text-lg font-black tracking-tight text-[#FFF4C7]">
                {config.student.fullName} · Portfolio {config.student.year}
              </p>
              <p className="mt-1 text-xs text-white/85">
                {config.courseName} ({config.courseCode}) · Cập nhật lần cuối: {config.lastUpdated}
              </p>
              <p className="mt-1 text-xs text-[#FFF4C7]/90">
                Liên hệ: {config.student.email} · Tuyên bố liêm chính: Vui lòng thay toàn bộ dữ
                liệu mẫu bằng minh chứng PDF thật trước khi nộp.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-bold">
              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="cursor-pointer hover:text-[#F6D03E] whitespace-nowrap"
              >
                Giới thiệu
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="cursor-pointer hover:text-[#F6D03E] whitespace-nowrap"
              >
                6 Dự án
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('summary')}
                className="cursor-pointer hover:text-[#F6D03E] whitespace-nowrap"
              >
                Tổng kết
              </button>
              <button
                type="button"
                onClick={() => setRubricOpen(true)}
                className="cursor-pointer hover:text-[#F6D03E] whitespace-nowrap"
              >
                Rubric Checklist
              </button>
            </div>
          </div>
        </footer>

        <ProjectModal
          project={activeModalProject}
          initialTab={modalInitialTab}
          onClose={() => setModalProjectId(null)}
          onEditProject={(id) => handleEditProject(id)}
        />

        <RubricDrawer
          open={rubricOpen}
          criteria={config.rubric}
          checkedMap={rubricChecked}
          onToggle={handleToggleRubric}
          onResetAll={handleResetRubric}
          onJump={handleRubricJump}
          onClose={() => setRubricOpen(false)}
        />

        <EditConfigModal
          open={editOpen}
          config={config}
          focusProjectId={editFocusProjectId}
          onSaveConfig={handleSaveConfig}
          onResetDefault={handleResetDefaultConfig}
          onClose={() => setEditOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
