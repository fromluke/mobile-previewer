// Vite handles asset imports at build time, but tsc on its own needs type
// declarations so they don't fail the typecheck step.

declare module '*.png' {
  const src: string
  export default src
}
