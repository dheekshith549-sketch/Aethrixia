import { useEffect, useState } from 'react';
import {
  X,
  Monitor,
  Smartphone,
  ArrowRight,
  Check,
  Users,
  Clock,
} from 'lucide-react';
import { CONCEPT_PROJECTS, type ConceptProject } from '../data/studioData';

interface DemoPreviewModalProps {
  project: ConceptProject | null;
  onClose: () => void;
  onSwitchProject: (project: ConceptProject) => void;
  onStartSimilar: (websiteType: string) => void;
}

function NovaConceptPreview() {
  const [size, setSize] = useState<'XS' | 'S' | 'M' | 'L'>('M');
  const [color, setColor] = useState<'Obsidian' | 'Slate'>('Obsidian');
  const [inBag, setInBag] = useState(false);

  return (
    <div className="bg-[#0B0C0F] text-[#F2F2F5] min-h-full">
      <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between">
        <span className="font-display text-[19px] tracking-[0.22em] font-semibold">NOVA</span>
        <span className="text-[12px] text-[#9E9FA8]">Autumn / Winter Concept</span>
      </div>

      <div className="p-6 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-7 aspect-[4/3] rounded-lg overflow-hidden bg-[#16171C]">
          <img
            src={CONCEPT_PROJECTS[0].image}
            alt="NOVA tailored wool overcoat lookbook"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="md:col-span-5">
          <p className="text-[12px] text-[#A1A1B5]">Outerwear Edition · Concept Piece</p>
          <h3 className="mt-2 font-display text-[30px] font-semibold leading-[1.12]">
            Structured Wool Overcoat
          </h3>
          <p className="mt-3 text-[14px] leading-[1.65] text-[#A8A9B4]">
            Architectural shoulder tailoring cut from dense double-faced Italian wool blend with concealed horn fastening and silk-lined sleeves.
          </p>

          <div className="mt-6 space-y-5">
            <div>
              <p className="text-[12px] text-[#A1A1B5] mb-2">Shade — {color}</p>
              <div className="flex gap-2">
                {(['Obsidian', 'Slate'] as const).map((shade) => (
                  <button
                    key={shade}
                    type="button"
                    onClick={() => {
                      setColor(shade);
                      setInBag(false);
                    }}
                    className={`px-3.5 py-2 rounded-md text-[12px] font-medium border transition-colors cursor-pointer ${
                      color === shade
                        ? 'bg-[#F2F2F5] text-[#0B0C0F] border-[#F2F2F5]'
                        : 'border-white/[0.15] text-[#C8C9D2] hover:border-white/40'
                    }`}
                  >
                    {shade}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[12px] text-[#A1A1B5] mb-2">Select size</p>
              <div className="grid grid-cols-4 gap-2">
                {(['XS', 'S', 'M', 'L'] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setSize(item);
                      setInBag(false);
                    }}
                    className={`py-2 rounded-md text-[13px] font-medium border transition-colors cursor-pointer ${
                      size === item
                        ? 'bg-[#F2F2F5] text-[#0B0C0F] border-[#F2F2F5]'
                        : 'border-white/[0.15] text-[#C8C9D2] hover:border-white/40'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setInBag(true)}
            className="mt-7 w-full min-h-[44px] rounded-md bg-[#F2F2F5] text-[#0B0C0F] text-[13px] font-semibold inline-flex items-center justify-center gap-2 hover:bg-white transition-colors cursor-pointer"
          >
            {inBag ? (
              <>
                <Check size={15} />
                <span>Added {color} · {size} (Demo)</span>
              </>
            ) : (
              <span>Add to demo bag</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

function LumoraConceptPreview() {
  const [filter, setFilter] = useState<'All' | 'Residential' | 'Cultural' | 'Civic'>('All');

  const commissions = [
    { name: 'Mirror Courtyard Villa', kind: 'Residential', area: '720 sqm', location: 'Alibaug' },
    { name: 'Monolith Art Foundation', kind: 'Cultural', area: '1,900 sqm', location: 'Bengaluru' },
    { name: 'Northbridge Public Library', kind: 'Civic', area: '3,400 sqm', location: 'Pune' },
    { name: 'Bronze Cliffside Pavilion', kind: 'Residential', area: '540 sqm', location: 'Coonoor' },
  ];

  const visible =
    filter === 'All' ? commissions : commissions.filter((item) => item.kind === filter);

  return (
    <div className="bg-[#F3F2EE] text-[#141518] min-h-full">
      <div className="px-6 py-4 border-b border-black/[0.08] flex items-center justify-between">
        <span className="font-display text-[19px] tracking-[0.16em] font-semibold">LUMORA</span>
        <span className="text-[12px] text-[#5C5E66]">Architecture Studio Concept</span>
      </div>

      <div className="p-6 md:p-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-[12px] font-medium text-[#5C5E66]">Spatial monograph</p>
              <h3 className="mt-2 font-display text-[30px] font-semibold leading-[1.12] tracking-[-0.02em]">
                Light, concrete, and quiet permanence.
              </h3>
              <p className="mt-3 text-[14px] leading-[1.65] text-[#4C4F59]">
                LUMORA is a demonstration architecture studio interface highlighting serene photography, clean typology indexing, and restrained copy.
              </p>
            </div>
            <p className="mt-6 pt-4 border-t border-black/[0.08] text-[12px] text-[#5C5E66]">
              Sample project listing shown strictly for interface demonstration.
            </p>
          </div>

          <div className="md:col-span-7 aspect-[4/3] md:aspect-auto rounded-lg overflow-hidden bg-[#E2E1DC]">
            <img
              src={CONCEPT_PROJECTS[1].image}
              alt="LUMORA architectural pavilion concept"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-black/[0.08]">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <h4 className="font-display text-[19px] font-semibold">Concept Archive</h4>
            <div className="flex items-center gap-1 p-1 rounded-md bg-black/[0.05]">
              {(['All', 'Residential', 'Cultural', 'Civic'] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`px-3 py-1.5 rounded text-[12px] font-medium transition-colors cursor-pointer ${
                    filter === item
                      ? 'bg-[#141518] text-white'
                      : 'text-[#5C5E66] hover:text-[#141518]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-black/[0.08] border-y border-black/[0.08]">
            {visible.map((c) => (
              <div
                key={c.name}
                className="py-4 flex flex-wrap items-center justify-between gap-3 text-[14px]"
              >
                <span className="font-medium text-[#141518]">{c.name}</span>
                <span className="text-[12px] text-[#5C5E66] tabular-nums">
                  {c.kind} · {c.location} · {c.area}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function VeloraConceptPreview() {
  const [courseTab, setCourseTab] = useState<'tasting' | 'botanical' | 'cellar'>('tasting');
  const [guests, setGuests] = useState(2);
  const [time, setTime] = useState('20:00');
  const [previewed, setPreviewed] = useState(false);

  const menus = {
    tasting: [
      { no: '01', name: 'Smoked scallop tartlet', note: 'Brown butter emulsion, finger lime' },
      { no: '02', name: 'Wood-fired duck breast', note: 'Black cherry glaze, charred leek' },
      { no: '03', name: 'Dark cacao ganache', note: 'Toasted hazelnut praline, sea salt' },
    ],
    botanical: [
      { no: '01', name: 'Heirloom beetroot carpaccio', note: 'Whipped cashew, aged balsamic' },
      { no: '02', name: 'Wild mushroom risotto', note: 'Black truffle oil, crisp sage' },
      { no: '03', name: 'Cardamom poached pear', note: 'Vanilla bean sorbet, oat tuile' },
    ],
    cellar: [
      { no: '01', name: 'Brut Reserve Blanc', note: 'Crisp citrus & brioche notes' },
      { no: '02', name: 'Old-Vine Syrah', note: 'Dark berry, cracked pepper finish' },
      { no: '03', name: 'Botanical Zero-Proof Flight', note: 'Roasted oolong, rosemary, verjus' },
    ],
  };

  return (
    <div className="bg-[#0C0A09] text-[#F5EFE7] min-h-full">
      <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between">
        <span className="font-display text-[19px] tracking-[0.2em] font-semibold">VELORA</span>
        <span className="text-[12px] text-[#A89F94]">Fine Dining Concept</span>
      </div>

      <div className="relative aspect-[16/7] min-h-[180px] overflow-hidden bg-[#161311]">
        <img
          src={CONCEPT_PROJECTS[2].image}
          alt="VELORA restaurant candlelit dining room"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0A09] via-[#0C0A09]/45 to-transparent" />
        <div className="absolute bottom-5 left-6 right-6">
          <p className="text-[12px] text-[#DFC49C]">Evening tasting room</p>
          <h3 className="font-display text-[28px] md:text-[32px] font-semibold leading-tight">
            Seasonal plates crafted over open fire.
          </h3>
        </div>
      </div>

      <div className="p-6 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-7">
          <div className="flex flex-wrap gap-6 border-b border-white/[0.08] text-[13px] font-medium">
            {[
              { id: 'tasting', label: 'Tasting' },
              { id: 'botanical', label: 'Botanical' },
              { id: 'cellar', label: 'Cellar' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCourseTab(item.id as typeof courseTab)}
                className={`pb-3 border-b-2 transition-colors cursor-pointer ${
                  courseTab === item.id
                    ? 'border-[#DFC49C] text-[#F5EFE7]'
                    : 'border-transparent text-[#8F877D] hover:text-[#DFD8CE]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="divide-y divide-white/[0.08] mt-2">
            {menus[courseTab].map((course) => (
              <div key={course.no} className="py-4 flex gap-4">
                <span className="font-mono text-[12px] text-[#DFC49C] mt-0.5 tabular-nums">
                  {course.no}
                </span>
                <div>
                  <p className="text-[15px] font-medium text-[#F5EFE7]">{course.name}</p>
                  <p className="mt-0.5 text-[13px] text-[#A2998E]">{course.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-5 rounded-xl bg-[#151210] border border-white/[0.08] p-5 flex flex-col justify-between">
          <div>
            <h4 className="font-display text-[18px] font-semibold">Table Selection Demo</h4>
            <p className="mt-1 text-[12px] text-[#A2998E]">
              Interactive booking UI preview (no live reservation).
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <span className="flex items-center gap-1.5 text-[12px] text-[#B8AEA2] mb-2">
                  <Users size={13} /> Guests
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {[2, 4, 6, 8].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => {
                        setGuests(n);
                        setPreviewed(false);
                      }}
                      className={`py-2 rounded text-[13px] font-medium border transition-colors cursor-pointer tabular-nums ${
                        guests === n
                          ? 'bg-[#DFC49C] text-[#0C0A09] border-[#DFC49C]'
                          : 'border-white/[0.12] text-[#DFD8CE] hover:border-white/35'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="flex items-center gap-1.5 text-[12px] text-[#B8AEA2] mb-2">
                  <Clock size={13} /> Preferred time
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {['19:00', '20:00', '21:30'].map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => {
                        setTime(slot);
                        setPreviewed(false);
                      }}
                      className={`py-2 rounded text-[13px] font-medium border transition-colors cursor-pointer tabular-nums ${
                        time === slot
                          ? 'bg-[#DFC49C] text-[#0C0A09] border-[#DFC49C]'
                          : 'border-white/[0.12] text-[#DFD8CE] hover:border-white/35'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setPreviewed(true)}
            className="mt-6 w-full min-h-[42px] rounded-md bg-[#F5EFE7] text-[#0C0A09] text-[13px] font-semibold hover:bg-white transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
          >
            {previewed ? (
              <>
                <Check size={15} />
                <span>Selected {guests} guests · {time}</span>
              </>
            ) : (
              <span>Preview booking state</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export function DemoPreviewModal({
  project,
  onClose,
  onSwitchProject,
  onStartSimilar,
}: DemoPreviewModalProps) {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#08090D]/90 backdrop-blur-md flex flex-col p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Concept project preview: ${project.name}`}
    >
      <div className="mx-auto w-full max-w-[1200px] mb-3 rounded-xl bg-[#171922] border border-white/[0.1] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {CONCEPT_PROJECTS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSwitchProject(item)}
              className={`px-3.5 py-1.5 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                item.id === project.id
                  ? 'bg-[#815CFF] text-[#08090D]'
                  : 'text-[#A1A1B5] hover:text-[#F5F5FA]'
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:inline-flex items-center p-0.5 rounded-lg bg-[#08090D] border border-white/[0.1]">
            <button
              type="button"
              onClick={() => setViewport('desktop')}
              className={`p-2 rounded-md transition-colors cursor-pointer ${
                viewport === 'desktop'
                  ? 'bg-[#171922] text-[#F5F5FA]'
                  : 'text-[#A1A1B5] hover:text-[#F5F5FA]'
              }`}
              aria-label="Desktop view"
              aria-pressed={viewport === 'desktop'}
            >
              <Monitor size={15} />
            </button>
            <button
              type="button"
              onClick={() => setViewport('mobile')}
              className={`p-2 rounded-md transition-colors cursor-pointer ${
                viewport === 'mobile'
                  ? 'bg-[#171922] text-[#F5F5FA]'
                  : 'text-[#A1A1B5] hover:text-[#F5F5FA]'
              }`}
              aria-label="Mobile view"
              aria-pressed={viewport === 'mobile'}
            >
              <Smartphone size={15} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onStartSimilar(project.websiteType)}
            className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#815CFF] text-[#08090D] text-[13px] font-semibold hover:bg-[#A78BFA] transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Build something similar</span>
            <ArrowRight size={14} />
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/[0.12] text-[#F5F5FA] hover:bg-[#232735] transition-colors cursor-pointer"
            aria-label="Close preview"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-0 flex justify-center overflow-hidden">
        <div
          className={`h-full w-full flex flex-col rounded-xl overflow-hidden border border-white/[0.12] bg-[#11131B] transition-[max-width] duration-200 ${
            viewport === 'mobile' ? 'max-w-[400px]' : 'max-w-[1200px]'
          }`}
        >
          <div className="h-9 px-4 bg-[#11131B] border-b border-white/[0.08] flex items-center justify-between text-[12px] text-[#A1A1B5] shrink-0">
            <span className="truncate font-mono">
              {project.id}.concept-preview
            </span>
            <span className="hidden sm:inline shrink-0">
              Demonstration concept · {project.industry}
            </span>
          </div>

          <div className="flex-1 overflow-y-auto">
            {project.id === 'nova' && <NovaConceptPreview />}
            {project.id === 'lumora' && <LumoraConceptPreview />}
            {project.id === 'velora' && <VeloraConceptPreview />}
          </div>
        </div>
      </div>
    </div>
  );
}
