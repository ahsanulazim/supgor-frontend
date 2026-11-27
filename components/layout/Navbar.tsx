import Image from "next/image"
import { Input } from "../ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "../ui/input-group"
import {
  LuHeart,
  LuRepeat,
  LuSearch,
  LuShoppingBag,
  LuUser,
} from "react-icons/lu"
import { Button } from "../ui/button"
import Link from "next/link"

const Navbar = () => {
  return (
    <div className="mx-auto flex w-full max-w-360 items-center gap-10 p-5">
      <div>
        <Link href="/">
          <Image
            src="/assets/logo-dark-2.png"
            alt="logo"
            width={167}
            height={29}
          />
        </Link>
      </div>
      <div className="flex-1">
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
      <div className="space-x-2">
        <Link href="/login">
          <Button variant="reverse" size="icon-xl">
            <LuUser />
          </Button>
        </Link>
        <Button variant="outline" size="icon-xl">
          <LuHeart />
        </Button>
        <Button variant="outline" size="icon-xl">
          <LuRepeat />
        </Button>
        <Button variant="outline" size="icon-xl">
          <LuShoppingBag />
        </Button>
      </div>
    </div>
  )
}

export default Navbar
