import Section from "@/components/layout/Section"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { LuHouse } from "react-icons/lu"

const notFound = () => {
  return (
    <Section className="flex min-h-[calc(100dvh-156px)] items-center justify-center">
      <div className="space-y-5 text-center">
        <Image
          className="mx-auto"
          src="/assets/404.png"
          alt="Not Found Image"
          width={397}
          height={256}
        />
        <h1 className="text-3xl font-bold">That Page Cant Be Found</h1>
        <p className="text-sm opacity-50">
          It looks like nothing was found at this location. Maybe try to search
          for what you are looking for?
        </p>
        <Link href="/">
          <Button size="lg">
            <LuHouse /> Go To Homepage
          </Button>
        </Link>
      </div>
    </Section>
  )
}

export default notFound
