import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import { DEFAULT_DEVICE_ID, DEVICES, getDevice, type Device } from './devices'
import { DeviceDropdown } from './DeviceDropdown'
import { PhoneShell } from './PhoneShell'
import { useViewportAbove } from './useViewportAbove'
import { useFitScale } from './useFitScale'
import './loadFonts'
import './styles.css'

const STORAGE_KEY = 'mp:device'

// Reserved vertical space for the topbar (~88px: 24 padding + 40 dropdown + 24 padding)
// + bottom stage padding (40px) + a small visual breathing buffer.
const CHROME_HEIGHT = 140
// Floor for the scaled shell — past this point we accept bottom overflow rather than
// shrink the device into illegibility.
const MIN_RENDERED_HEIGHT = 400

export interface PreviewerProps {
  /** Small label, top-left. Defaults to "Client". */
  client?: string
  /** Larger title, top-left. Defaults to "Project Title". */
  title?: string
  /** Override the device list. Defaults to all built-ins. */
  devices?: Device[]
  /** Initial device id. Defaults to iPhone 15 Pro. Overridden by localStorage if set. */
  defaultDeviceId?: string
  /** Below this viewport width, the shell is hidden and children render full-bleed. */
  shellBreakpoint?: number
  /** localStorage key for persisting the selected device. Pass `null` to disable persistence. */
  storageKey?: string | null
  children?: ReactNode
}

export function Previewer({
  client = 'Client',
  title = 'Project Title',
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

  // Scale based on the TALLEST device so the scale factor stays constant
  // when switching devices — only the inner shell morphs, not its overall
  // visual size relative to the viewport.
  const tallestShellHeight = useMemo(
    () => Math.max(...devices.map((d) => d.screen.height + d.shell.paddingY * 2)),
    [devices],
  )
  const scale = useFitScale({
    shellHeight: tallestShellHeight,
    chromeHeight: CHROME_HEIGHT,
    minRenderedHeight: MIN_RENDERED_HEIGHT,
    enabled: showShell,
  })

  if (!showShell) {
    return <div className="mp-responsive">{children}</div>
  }

  const stageStyle = { '--mp-scale': scale } as CSSProperties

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
      <div className="mp-stage" style={stageStyle}>
        <PhoneShell device={device}>{children}</PhoneShell>
      </div>
    </div>
  )
}
