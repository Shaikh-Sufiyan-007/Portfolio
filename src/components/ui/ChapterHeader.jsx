export function ChapterHeader({ number, eyebrow, title, intro }) {
  return (
    <header className="chapter-header">
      <div className="chapter-header__meta"><span>{number}</span><span>{eyebrow}</span></div>
      <h2 dangerouslySetInnerHTML={{ __html: title }} />
      {intro && <p>{intro}</p>}
    </header>
  )
}
