import Link from "next/link"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "../ui/navigation-menu"
import { Category_Constants } from "@/helper/Category_Constants"

const Category = () => {
  return (
    <div className="mx-auto max-w-360 px-5">
      <NavigationMenu>
        <NavigationMenuList className="gap-5">
          {Category_Constants.map((category) => (
            <NavigationMenuItem key={category.id}>
              <NavigationMenuLink
                className={`${navigationMenuTriggerStyle()} rounded-none px-0 hover:bg-transparent hover:text-primary`}
                render={<Link href={`/${category.link}`}>{category.name}</Link>}
              />
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  )
}

export default Category
