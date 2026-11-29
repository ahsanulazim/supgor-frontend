"use client"

import Section from "@/components/layout/Section"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

const layout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname()

  const [pathTitle, setPathTitle] = useState<String>("")

  useEffect(() => {
    if (pathname === "/login") {
      setPathTitle("Login")
    } else {
      setPathTitle("Register")
    }
  }, [pathname])

  return (
    <>
      <Section className="my-5">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/">Home</Link>} />
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{pathTitle}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </Section>
      <Section>
        <div className="mx-auto flex max-w-4xl shadow-md">
          <div className="flex-1/2 max-md:hidden">
            <Image
              src="/assets/image-04-1.webp"
              alt="Auth Image"
              className="h-full w-full object-cover"
              width={466}
              height={628}
            />
          </div>

          <Card
            className={
              "flex-1/2 rounded-l-none ring-0 [--card-spacing:--spacing(6)]"
            }
          >
            {children}
          </Card>
        </div>
      </Section>
    </>
  )
}

export default layout
