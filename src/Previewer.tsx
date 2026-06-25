import { useEffect, useState, type ReactNode } from 'react'
import { DEFAULT_DEVICE_ID, DEVICES, getDevice, type Device } from './devices'
import { DeviceDropdown } from './DeviceDropdown'
import { PhoneShell } from './PhoneShell'
import { useViewportAbove } from './useViewportAbove'
import './loadFonts'
import './styles.css'

const STORAGE_KEY = 'mp:device'

export interface PreviewerProps {
  client: string
  title: string
  /** Override the device list. Defaults to all built-ins. */
  devices?: Device[]
  /** Initial device id. Defaults to iPhone 15 Pro. Overridden by localStorage if set. */
  defaultDeviceId?: string
  /** Below this viewport width, the shell is hidden and children render full-bleed. */
  shellBreakpoint?: number
  /** localStorage key for persisting the selected device. Pass `null` to disable persistence. */
  storageKey?: string | null
  children: ReactNode
}

export function Previewer({
  client,
  title,
  devices = DEVICES,
  defaultDeviceId = DEFAULT_DEVICE_ID,
  shellBreakpoint = 789,
  storageKey = STORAGE_KEY,
  children,
}: PreviewerProps) {
  const [deviceId, setDeviceId] = useState(() => {
    if (storageKey && typeof window !== 'undefined') {
      const saved = window.localStorage.getItem(storageKey)
      if (saved && devices.some((d) => d.id === saved)) return saved
    }
    return defaultDeviceId
  })

  useEffect(() => {
    if (!storageKey || typeof window === 'undefined') return
    try {
      window.localStorage.setItem(storageKey, deviceId)
    } catch {
      // Storage may be unavailable (Safari private mode, quota, disabled).
      // The previewer still works without persistence; just skip.
    }
  }, [deviceId, storageKey])

  const showShell = useViewportAbove(shellBreakpoint)
  const device = getDevice(deviceId)

  if (!showShell) {
    return <div className="mp-responsive">{children}</div>
  }

  return (
    <div className="mp-root">
      <header className="mp-topbar">
        <div className="mp-title-wrap">
          <p className="mp-client">{client}</p>
          <p className="mp-title">{title}</p>
        </div>
        <div className="mp-controls">
          <DeviceDropdown devices={devices} value={deviceId} onChange={setDeviceId} />
        </div>
      </header>
      <div className="mp-stage">
        <PhoneShell device={device}>{children}</PhoneShell>
      </div>
    </div>
  )
}
