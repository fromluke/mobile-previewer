import { useEffect, useRef, useState } from 'react'
import type { Device } from './devices'

interface Props {
  devices: Device[]
  value: string
  onChange: (id: string) => void
}

export function DeviceDropdown({ devices, value, onChange }: Props) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const current = devices.find((d) => d.id === value) ?? devices[0]

  useEffect(() => {
    if (!open) return
    const onDocClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDocClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDocClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="mp-dropdown" ref={rootRef}>
      <button
        type="button"
        className="mp-dropdown-trigger"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="mp-dropdown-label">{current.label}</span>
        <svg
          className={`mp-dropdown-caret${open ? ' is-open' : ''}`}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 6L8 10L12 6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {open && (
        <ul className="mp-dropdown-menu" role="listbox">
          {devices.map((d) => (
            <li key={d.id}>
              <button
                type="button"
                role="option"
                aria-selected={d.id === value}
                className={`mp-dropdown-option${d.id === value ? ' is-selected' : ''}`}
                onClick={() => {
                  onChange(d.id)
                  setOpen(false)
                }}
              >
                <span>{d.label}</span>
                <span className="mp-dropdown-option-dims">
                  {d.screen.width}&times;{d.screen.height}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
