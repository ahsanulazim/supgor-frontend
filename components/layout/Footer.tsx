import Image from "next/image"
import { Button } from "../ui/button"
import { ButtonGroup } from "../ui/button-group"
import { Field } from "../ui/field"
import { Input } from "../ui/input"
import { Separator } from "../ui/separator"

const Footer = () => {
  return (
    <footer className="border-t border-t-neutral-300 bg-neutral-100">
      <section className="mx-auto flex max-w-360 justify-between gap-10 px-5 py-10 max-md:flex-col md:items-center md:gap-5">
        <div className="flex-1/2">
          <h2 className="text-2xl font-bold text-slate-700 lg:text-3xl">
            Join the Supgor Club!
          </h2>
          <p className="max-w-lg text-sm opacity-70 lg:text-base">
            Whether you're welcoming new contacts or sharing the latest news,
            you can make your business look good in just a few clicks.
          </p>
        </div>
        <div className="flex flex-1/2 md:justify-end">
          {" "}
          <form>
            <Field className="max-w-md">
              <ButtonGroup>
                <Input
                  type="email"
                  required
                  id="input-button-group"
                  placeholder="Enter Your Email Address"
                  className="placeholder:text-sm sm:h-12"
                />
                <Button type="submit" className="sm:h-12">
                  Subscribe
                </Button>
              </ButtonGroup>
              <p className="text-xs opacity-70 lg:text-sm">
                By subscribing you agree to our Terms & Conditions and Privacy &
                Cookies Policy .
              </p>
            </Field>
          </form>
        </div>
      </section>
      <Separator className="mx-auto max-w-360 px-5" />
      <section className="mx-auto max-w-360 px-5 py-10">
        <div className="footer">
          <div className="min-sm:max-lg:col-span-2">
            <Image
              src="/assets/logo-dark-2.png"
              alt="logo"
              className="min-w-35"
              width={167}
              height={29}
            />
            <div className="mt-5 space-y-5">
              <p className="text-xs">
                75 Hoel Trok Station Road, Cardiff, UK United Kingdom
              </p>
              <a
                className="font-bold text-primary"
                href="mailto:ahsanulazimplabon@gmail.com"
              >
                ahsanulazimplabon@gmail.com
              </a>
            </div>
          </div>
          <div>
            <h3>Get to Know Us</h3>
            <ul>
              <li>Careers for Supgor</li>
              <li>About Supgor</li>
              <li>Inverstor Relations</li>
              <li>Supgor Devices</li>
              <li>Customer reviews</li>
              <li>Social Responsibility</li>
              <li>Store Locations</li>
            </ul>
          </div>

          <div>
            <h3>Let Us Help You</h3>
            <ul>
              <li>Your Orders</li>
              <li>Returns &amp; Replacements</li>
              <li>Shipping Rates &amp; Policies</li>
              <li>Refund and Returns Policy</li>
              <li>Privacy Policy</li>
              <li>Terms and Conditions</li>
              <li>Cookie Settings</li>
              <li>Help Center</li>
            </ul>
          </div>

          <div>
            <h3>Make Money with Us</h3>
            <ul>
              <li>Sell on Supgor</li>
              <li>Sell Your Services on Supgor</li>
              <li>Sell on Supgor Business</li>
              <li>Sell Your Apps on Supgor</li>
              <li>Become an Affilate</li>
              <li>Advertise Your Products</li>
              <li>Sell-Publish with Us</li>
              <li>Become an Supgor Vendor</li>
            </ul>
          </div>

          <div>
            <h3>For Buyers</h3>
            <ul>
              <li>FAQ</li>
              <li>Track Order</li>
              <li>Contact</li>
              <li>About Us</li>
            </ul>
          </div>
        </div>
      </section>
    </footer>
  )
}

export default Footer
