const Section = ({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) => {
  return (
    <section className={`mx-auto max-w-360 px-5 ${className || ""}`}>
      {children}
    </section>
  )
}

export default Section
