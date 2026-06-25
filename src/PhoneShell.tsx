import { type CSSProperties, type ReactNode } from 'react'
import type { Device } from './devices'

interface Props {
  device: Device
  children: ReactNode
}

// CSS custom properties carry the device dimensions. Because all four
// (width/height/padding/border-radius on shell + screen) are transition
// targets, swapping `device` makes the box morph smoothly between presets.
export function PhoneShell({ device, children }: Props) {
  const vars = {
    '--mp-screen-w': `${device.screen.width}px`,
    '--mp-screen-h': `${device.screen.height}px`,
    '--mp-screen-radius': `${device.screen.radius}px`,
    '--mp-shell-px': `${device.shell.paddingX}px`,
    '--mp-shell-py': `${device.shell.paddingY}px`,
    '--mp-shell-radius': `${device.shell.radius}px`,
  } as CSSProperties

  return (
    <div className="mp-phone-shell" style={vars} data-device={device.id}>
      <div className="mp-phone-screen">{children}</div>
    </div>
  )
}
