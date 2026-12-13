import {
  Activity,
  ArrowRight,
  CalendarDays,
  FileText,
  MessageSquareText,
  Search,
  ShieldCheck,
  Sparkles,
  UsersRound,
  Video,
} from 'lucide-react'
import { useState } from 'react'
import type { Project } from '../../types/portfolio.ts'

type ProjectPreviewProps = {
  project: Project
}

function FlowStep({
  icon: Icon,
  label,
}: {
  icon: typeof Video
  label: string
}) {
  return (
    <div className="flex min-w-0 flex-1 flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-2 py-3 text-center sm:px-3 sm:py-4">
      <Icon className="size-4 text-blue-200 sm:size-5" aria-hidden="true" />
      <span className="text-[10px] leading-tight text-zinc-400 sm:text-xs">
        {label}
      </span>
    </div>
  )
}

function InventoryPreview() {
  return (
    <>
      <div className="flex items-center justify-between text-[10px] font-medium tracking-[0.16em] text-zinc-500 uppercase">
        <span>Demand forecast</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-blue-400" />
          XGBoost · LSTM · ARIMA
        </span>
      </div>
      <svg
        viewBox="0 0 640 220"
        className="mt-4 h-[calc(100%-2rem)] w-full"
        role="presentation"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="forecast-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#60a5fa" stopOpacity=".25" />
            <stop offset="1" stopColor="#60a5fa" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[35, 85, 135, 185].map((y) => (
          <line
            key={y}
            x1="8"
            x2="632"
            y1={y}
            y2={y}
            stroke="rgba(255,255,255,.08)"
            strokeDasharray="3 7"
          />
        ))}
        <path
          d="M8 155 C55 142 73 97 120 118 S190 147 235 95 S310 110 355 79 S425 113 470 62 S550 83 632 28 V210 H8Z"
          fill="url(#forecast-fill)"
        />
        <path
          d="M8 155 C55 142 73 97 120 118 S190 147 235 95 S310 110 355 79 S425 113 470 62 S550 83 632 28"
          fill="none"
          stroke="#60a5fa"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M8 170 C65 153 85 145 120 140 S190 132 235 126 S310 115 355 103 S425 96 470 83 S550 67 632 56"
          fill="none"
          stroke="#a78bfa"
          strokeWidth="2"
          strokeDasharray="5 7"
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute right-5 bottom-4 rounded-lg border border-blue-300/20 bg-blue-400/10 px-2.5 py-1.5 text-[10px] text-blue-100">
        Weekly model retraining
      </div>
    </>
  )
}

function RagPreview() {
  return (
    <>
      <div className="flex items-center justify-between text-[10px] font-medium tracking-[0.16em] text-zinc-500 uppercase">
        <span>Retrieval augmented generation</span>
        <span className="text-blue-200/80">Video → Answer</span>
      </div>
      <div className="mt-7 flex items-center gap-2 sm:gap-3">
        <FlowStep icon={Video} label="Video audio" />
        <ArrowRight
          className="size-3 shrink-0 text-blue-300/70 sm:size-4"
          aria-hidden="true"
        />
        <FlowStep icon={FileText} label="Transcript" />
        <ArrowRight
          className="size-3 shrink-0 text-blue-300/70 sm:size-4"
          aria-hidden="true"
        />
        <FlowStep icon={Search} label="Top matches" />
        <ArrowRight
          className="size-3 shrink-0 text-blue-300/70 sm:size-4"
          aria-hidden="true"
        />
        <FlowStep icon={MessageSquareText} label="Contextual answer" />
      </div>
      <div className="mt-5 flex items-center justify-center gap-2 text-[10px] text-zinc-500">
        <span className="size-1.5 rounded-full bg-blue-400 motion-safe:animate-pulse" />
        Whisper · BGE-M3 · Llama 3.2
      </div>
    </>
  )
}

function TheoriaPreview() {
  return (
    <>
      <div className="flex items-center justify-between text-[10px] font-medium tracking-[0.16em] text-zinc-500 uppercase">
        <span>Explainable bias detection</span>
        <ShieldCheck className="size-4 text-violet-200" aria-hidden="true" />
      </div>
      <div className="mt-7 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 sm:gap-3">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 sm:p-4">
          <p className="text-[9px] tracking-wider text-zinc-500 uppercase">
            Input
          </p>
          <div className="mt-3 space-y-1.5">
            <span className="block h-1.5 w-full rounded-full bg-white/15" />
            <span className="block h-1.5 w-4/5 rounded-full bg-white/10" />
            <span className="block h-1.5 w-3/5 rounded-full bg-white/10" />
          </div>
        </div>
        <ArrowRight
          className="size-3 text-violet-200/70 sm:size-4"
          aria-hidden="true"
        />
        <div className="rounded-xl border border-violet-300/20 bg-violet-400/[0.08] p-3 text-center sm:p-4">
          <Sparkles
            className="mx-auto size-4 text-violet-200"
            aria-hidden="true"
          />
          <p className="mt-2 text-[9px] tracking-wider text-violet-100/80 uppercase">
            Model
          </p>
        </div>
        <ArrowRight
          className="size-3 text-violet-200/70 sm:size-4"
          aria-hidden="true"
        />
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 sm:p-4">
          <p className="text-[9px] tracking-wider text-zinc-500 uppercase">
            Explanation
          </p>
          <span className="mt-3 block h-1.5 w-full rounded-full bg-violet-200/30" />
          <span className="mt-1.5 block h-1.5 w-3/4 rounded-full bg-white/10" />
        </div>
      </div>
      <p className="mt-5 text-center text-[10px] text-zinc-500">
        Phi-3 · Vicuna-7B · LoRA / QLoRA
      </p>
    </>
  )
}

function ClubLinkPreview() {
  return (
    <>
      <div className="flex items-center justify-between text-[10px] font-medium tracking-[0.16em] text-zinc-500 uppercase">
        <span>Clubs &amp; events</span>
        <div className="flex items-center gap-1.5 text-zinc-400">
          <UsersRound className="size-3.5" aria-hidden="true" />
          Community
        </div>
      </div>
      <div className="mt-5 grid grid-cols-[0.8fr_1.2fr] gap-3">
        <div className="rounded-xl border border-white/10 bg-white/[0.035] p-3 sm:p-4">
          <div className="flex items-center gap-2">
            <CalendarDays
              className="size-4 text-emerald-200"
              aria-hidden="true"
            />
            <span className="text-[10px] text-zinc-300">Upcoming events</span>
          </div>
          <div className="mt-4 space-y-2">
            <div className="flex items-center gap-2 rounded-lg bg-white/[0.04] p-2">
              <span className="size-6 rounded-md bg-emerald-300/15" />
              <span className="h-1.5 flex-1 rounded-full bg-white/15" />
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-white/[0.04] p-2">
              <span className="size-6 rounded-md bg-blue-300/15" />
              <span className="h-1.5 w-3/4 rounded-full bg-white/15" />
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.035] p-3 sm:p-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-zinc-300">Discover clubs</span>
            <Activity className="size-3.5 text-emerald-200" aria-hidden="true" />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {['bg-blue-300/15', 'bg-violet-300/15', 'bg-amber-300/15', 'bg-rose-300/15'].map(
              (color) => (
                <div
                  key={color}
                  className="rounded-lg border border-white/[0.06] bg-black/10 p-2"
                >
                  <span className={`block size-5 rounded-md ${color}`} />
                  <span className="mt-2 block h-1 w-full rounded-full bg-white/15" />
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export function ProjectPreview({ project }: ProjectPreviewProps) {
  const [failed, setFailed] = useState(false)
  const image = project.images[0]

  if (image && !failed) {
    return (
      <div className="aspect-video overflow-hidden rounded-xl border border-white/10 bg-black/20">
        <img
          src={image}
          alt={`${project.title} screenshot`}
          className="h-full w-full object-cover"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      </div>
    )
  }

  let preview = <InventoryPreview />
  if (project.slug === 'rag-based-video-assistant') {
    preview = <RagPreview />
  } else if (project.slug === 'theoria-cognitive-bias-detection') {
    preview = <TheoriaPreview />
  } else if (project.slug === 'clublink-clubs-events-platform') {
    preview = <ClubLinkPreview />
  }

  return (
    <div
      role="img"
      aria-label={`${project.title} technical preview`}
      className="project-preview relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-[#0b1020] p-4 sm:p-5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,.12) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />
      <div className="relative h-full">{preview}</div>
    </div>
  )
}
