import Link from "next/link"
import { SidebarTrigger } from "../ui/sidebar"
import Image from "next/image"
import { InputGroup, InputGroupAddon, InputGroupInput } from "../ui/input-group"
import {
  LuHeart,
  LuRepeat,
  LuSearch,
  LuShoppingBasket,
  LuUser,
} from "react-icons/lu"
import { Button } from "../ui/button"
import { Badge } from "../ui/badge"

const Navbar = () => {
  return (
    <div className="mx-auto flex w-full max-w-360 items-center p-5 lg:gap-10">
      <div className="flex items-center max-lg:w-1/2 lg:hidden">
        <SidebarTrigger size="icon-xl" className="-ml-1 size-min" />
      </div>
      <div>
        <Link href="/">
          <Image
            src="/assets/logo-dark-2.png"
            alt="logo"
            className="min-w-35"
            width={167}
            height={29}
          />
        </Link>
      </div>
      <div className="flex-1 max-lg:hidden">
        <InputGroup className="h-12 w-full">
          <InputGroupInput
            type="search"
            placeholder="Search popular products..."
          />
          <InputGroupAddon>
            <LuSearch />
          </InputGroupAddon>
        </InputGroup>
      </div>
      <div className="flex justify-end max-lg:w-1/2">
        <div className="space-x-2 max-lg:hidden">
          <Link href="/login">
            <Button variant="reverse" size="icon-xl">
              <LuUser />
            </Button>
          </Link>
          <Button variant="outline" size="icon-xl" className="relative">
            <LuHeart />
            <Badge className="absolute -top-1 -right-2">0</Badge>
          </Button>
          <Button variant="outline" size="icon-xl">
            <LuRepeat />
          </Button>
          <Button variant="outline" size="icon-xl" className="relative">
            <LuShoppingBasket />
            <Badge className="absolute -top-1 -right-2">0</Badge>
          </Button>
        </div>
        <button className="relative lg:hidden">
          <LuShoppingBasket size={25} />
          <Badge className="absolute -top-1 -right-2">0</Badge>
        </button>
      </div>
    </div>
  )
}

export default Navbar
