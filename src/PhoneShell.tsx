import { type CSSProperties, type ReactNode } from 'react'
import type { Device } from './devices'
import topBarSrc from './assets/ios-safari-top.png'
import bottomBarSrc from './assets/ios-safari-bottom.png'

interface Props {
  device: Device
  children: ReactNode
}

// CSS custom properties carry the device dimensions. Because all four
// (width/height/padding/border-radius on shell + screen) are transition
// targets, swapping `device` makes the box morph smoothly between presets.
//
// The screen renders three vertical slots:
//   1. iOS status bar (top PNG)        — fixed aspect
//   2. content area                    — flex: 1, receives the prototype
//   3. iOS Safari URL/nav bar (bottom) — fixed aspect, includes home indicator
// The prototype's `100%` height is now the content area, not the full screen.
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
      <div className="mp-phone-screen">
        <img className="mp-browser-bar mp-browser-bar--top" src={topBarSrc} alt="" />
        <div className="mp-content">{children}</div>
        <img className="mp-browser-bar mp-browser-bar--bottom" src={bottomBarSrc} alt="" />
      </div>
    </div>
  )
}
