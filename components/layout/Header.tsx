import { SidebarInset, SidebarProvider, SidebarTrigger } from "../ui/sidebar"
import { AppSidebar } from "../app-sidebar"
import { Separator } from "../ui/separator"
import TopSlider from "./TopSlider"
import Navbar from "./Navbar"
import Category from "./Category"

const Header = ({ children }: { children: React.ReactNode }) => {
  return (
    <SidebarProvider>
      <AppSidebar collapsible="offcanvas" />
      <SidebarInset>
        <section className="bg-primary-foreground">
          <TopSlider />
        </section>
        <nav className="sticky top-0 z-50 bg-white">
          <Navbar />
        </nav>
        <nav className="max-lg:hidden">
          <Category />
        </nav>
        <Separator />

        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}

export default Header
