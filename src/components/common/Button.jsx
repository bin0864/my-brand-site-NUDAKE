export default function Button({
  href,
  children,
  variant = 'outline',
  className = '',
  ...props
}) {
  const classes = `cta-button ${variant} ${className}`

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...props}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      type="button"
      className={classes}
      {...props}
    >
      {children}
    </button>
  )
}