export default function Button({ href, children, variant = 'outline', className = '', ...props }) {
  const classes = 'cta-button ' + variant + ' ' + className
  return href ? <a href={href} className={classes} {...props}>{children}</a> : <button type="button" className={classes} {...props}>{children}</button>
}
