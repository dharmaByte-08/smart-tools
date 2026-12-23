export function PageContainer({ children, className = '', as: Tag = 'motionless', ...props }) {
  const Component = Tag === 'motionless' ? 'div' : Tag
  return (
    <Component className={`mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8 ${className}`} {...props}>
      {children}
    </Component>
  )
}