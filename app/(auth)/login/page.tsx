"use client"
import { Button } from "@/components/ui/button"
import {
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { loginSchema } from "@/schema/AuthSchema"
import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { LuChevronRight } from "react-icons/lu"
import z from "zod"

const page = () => {
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const onSubmit = (data: z.infer<typeof loginSchema>) => {}

  return (
    <>
      <CardHeader>
        <CardTitle>Login to your account</CardTitle>
        <CardDescription>
          Enter your email below to login to your account
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  aria-invalid={!!errors.email}
                  {...register("email")}
                />
                {errors.email && (
                  <FieldError>{errors.email.message}</FieldError>
                )}
              </div>
              <div className="grid gap-2">
                <FieldLabel htmlFor="password">Password</FieldLabel>

                <Input
                  id="password"
                  placeholder="******"
                  aria-invalid={!!errors.password}
                  type="password"
                  {...register("password")}
                />
                <Link
                  href="#"
                  className="inline-block text-sm underline-offset-4 hover:underline"
                >
                  Lost your password?
                </Link>
                {errors.password && (
                  <FieldError>{errors.password.message}</FieldError>
                )}
              </div>
            </div>
            <div className="space-y-3">
              <Button type="submit" className="w-full">
                Login <LuChevronRight />
              </Button>
              <Button type="button" variant="outline" className="w-full">
                <svg
                  aria-label="Google logo"
                  width="16"
                  height="16"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 512 512"
                >
                  <g>
                    <path d="m0 0H512V512H0" fill="#fff"></path>
                    <path
                      fill="#34a853"
                      d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                    ></path>
                    <path
                      fill="#4285f4"
                      d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                    ></path>
                    <path
                      fill="#fbbc02"
                      d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                    ></path>
                    <path
                      fill="#ea4335"
                      d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                    ></path>
                  </g>
                </svg>
                Login with Google
              </Button>
            </div>
          </FieldGroup>
        </form>
        <CardDescription className="mt-5 text-center text-xs">
          By continuing, you accept the Website Regulations , Regulations for
          the sale of alcoholic beverages and the
        </CardDescription>
      </CardContent>
      <Separator />
      <CardFooter className="flex-col gap-2">
        <p>
          You dont have an account yet?{" "}
          <Link
            href="/register"
            className="font-bold text-primary hover:underline"
          >
            Register Now
          </Link>
        </p>
      </CardFooter>
    </>
  )
}

export default page
