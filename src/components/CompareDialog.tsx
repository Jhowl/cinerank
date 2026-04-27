'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const CURRENT_YEAR = 2026
const FIRST_YEAR = 2010
const YEARS = Array.from({ length: CURRENT_YEAR - FIRST_YEAR + 1 }, (_, i) => CURRENT_YEAR - i)

interface Props {
  activeYear: number
}

export default function CompareDialog({ activeYear }: Props) {
  const [open, setOpen] = useState(false)
  const [yearA, setYearA] = useState(activeYear)
  const [yearB, setYearB] = useState(activeYear === CURRENT_YEAR ? CURRENT_YEAR - 1 : CURRENT_YEAR)
  const dialogRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  useEffect(() => {
    setYearA(activeYear)
  }, [activeYear])

  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    function onClickOut(e: MouseEvent) {
      if (dialogRef.current && !dialogRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClickOut)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClickOut)
    }
  }, [open])

  function handleCompare() {
    if (yearA === yearB) return
    router.push(`/compare?a=${yearA}&b=${yearB}`)
    setOpen(false)
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium transition-colors bg-surface-2 hover:bg-[var(--border-2)] text-theme-2 hover:text-theme-1 border border-theme"
      >
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
          <path d="M1 6.5h11M8 3l3 3.5-3 3.5M5 3L2 6.5 5 10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Compare
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setOpen(false)} />

          {/* Panel */}
          <div
            ref={dialogRef}
            className="relative bg-[var(--surface)] border border-[var(--border)] rounded-2xl shadow-2xl p-6 w-full max-w-sm"
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-sm font-semibold text-theme-1">Compare Years</h2>
              <button
                onClick={() => setOpen(false)}
                className="w-6 h-6 flex items-center justify-center rounded-md text-theme-3 hover:text-theme-1 hover:bg-surface-2 transition-colors"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-5">
              {/* Year A */}
              <div>
                <label className="text-[10px] font-medium text-theme-3 uppercase tracking-wider mb-1.5 block">
                  Year A
                </label>
                <select
                  value={yearA}
                  onChange={(e) => setYearA(Number(e.target.value))}
                  className="w-full h-9 px-2.5 rounded-lg text-sm font-medium bg-[var(--bg)] border border-[var(--border)] text-theme-1 focus:outline-none focus:border-[var(--border-2)] appearance-none cursor-pointer"
                >
                  {YEARS.map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>

              {/* Year B */}
              <div>
                <label className="text-[10px] font-medium text-theme-3 uppercase tracking-wider mb-1.5 block">
                  Year B
                </label>
                <select
                  value={yearB}
                  onChange={(e) => setYearB(Number(e.target.value))}
                  className="w-full h-9 px-2.5 rounded-lg text-sm font-medium bg-[var(--bg)] border border-[var(--border)] text-theme-1 focus:outline-none focus:border-[var(--border-2)] appearance-none cursor-pointer"
                >
                  {YEARS.map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>
            </div>

            {yearA === yearB && (
              <p className="text-[11px] text-amber-400 mb-3">Pick two different years to compare.</p>
            )}

            <button
              onClick={handleCompare}
              disabled={yearA === yearB}
              className="w-full h-9 rounded-lg text-sm font-medium bg-zinc-100 text-zinc-900 hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Compare {yearA} vs {yearB}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
