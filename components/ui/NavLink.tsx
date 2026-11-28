"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

interface NavLinkProps {
  children: React.ReactNode
  href: string
  className?: string
}

const NavLink = ({ children, href, className }: NavLinkProps) => {
  const pathname = usePathname()
  console.log(pathname)

  return (
    <Link href={href} className={`${className}`}>
      {children}
    </Link>
  )
}

export default NavLink
