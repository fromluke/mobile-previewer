export interface Device {
  id: string
  label: string
  screen: { width: number; height: number; radius: number }
  shell: { paddingX: number; paddingY: number; radius: number }
}

// Numbers come straight from the Figma source (file fnyvq4KoID95ea6KNsqYhz).
// Shell padding is the bezel between the outer stroke and the inner screen.
export const DEVICES: Device[] = [
  {
    id: 'iphone-15-pro',
    label: 'iPhone 15 Pro',
    screen: { width: 393, height: 852, radius: 60 },
    shell: { paddingX: 12, paddingY: 12, radius: 72 },
  },
  {
    id: 'iphone-15-pro-max',
    label: 'iPhone 15 Pro Max',
    screen: { width: 430, height: 932, radius: 60 },
    shell: { paddingX: 12, paddingY: 12, radius: 72 },
  },
  {
    id: 'iphone-se',
    label: 'iPhone SE',
    screen: { width: 375, height: 676, radius: 0 },
    shell: { paddingX: 16, paddingY: 80, radius: 56 },
  },
]

export const DEFAULT_DEVICE_ID = 'iphone-15-pro'

export function getDevice(id: string): Device {
  return DEVICES.find((d) => d.id === id) ?? DEVICES[0]
}
