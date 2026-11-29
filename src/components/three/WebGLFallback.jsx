export function WebGLFallback() {
  return (
    <div className="webgl-fallback">
      <span className="webgl-fallback__orb" />
      <p>Atmospheric mode</p>
      <small>WebGL is unavailable, so the story continues in a lightweight static view.</small>
    </div>
  )
}
