export default function SectionTitle({
  label,
  title,
  desc,
  children,
  className = ''
}) {
  return (
    <div className={`section-heading ${className}`}>
      <div>
        <p className="eyebrow">
          {label}
        </p>

        <h2>{title}</h2>

        {desc && (
          <p className="section-desc">
            {desc}
          </p>
        )}
      </div>

      {children}
    </div>
  )
}