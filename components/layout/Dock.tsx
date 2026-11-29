import { LuHeart, LuHouse, LuSearch, LuUser } from "react-icons/lu"
import { Separator } from "../ui/separator"
import NavLink from "../ui/NavLink"

const Dock = () => {
  return (
    <div className="sticky bottom-0 z-50 bg-primary-foreground text-primary lg:hidden">
      <Separator />
      <div className="dock">
        <NavLink href="/" className="dock-active">
          <LuHouse />
          <span>Home</span>
        </NavLink>
        <button>
          <LuSearch />
          <span>Search</span>
        </button>
        <button>
          <LuHeart />
          <span>Wishlist</span>
        </button>
        <NavLink href="/login" className="dock-active">
          <LuUser />
          <span>Account</span>
        </NavLink>
      </div>
    </div>
  )
}

export default Dock
