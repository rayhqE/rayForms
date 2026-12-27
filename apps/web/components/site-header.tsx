"use client"

import { IconLogout, IconMenu2, IconSettings } from "@tabler/icons-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { usePathname } from "next/navigation"

import { AnimatedThemeToggler } from "~/components/ui/animated-theme-toggler"
import { Button } from "~/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu"
import { Separator } from "~/components/ui/separator"
import { SidebarTrigger } from "~/components/ui/sidebar"
import { useLogout } from "~/hooks/api/auth"

const titles: Record<string, string> = {
  "/dashboard/forms": "Forms",
  "/dashboard": "Dashboard",
}

export function SiteHeader() {
  const pathname = usePathname()
  const router = useRouter()
  const { logoutAsync, isPending } = useLogout()

  const title =
    Object.entries(titles).find(
      ([path]) => pathname === path || pathname.startsWith(`${path}/`)
    )?.[1] ?? ""

  const handleLogout = async () => {
    await logoutAsync()
    router.push("/login")
  }

  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-4"
        />
        <h1 className="text-base font-medium">{title}</h1>

        <div className="ml-auto flex items-center gap-2">
          <AnimatedThemeToggler />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="size-8">
                <IconMenu2 className="size-4" />
                <span className="sr-only">Open menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              <DropdownMenuItem asChild>
                <Link href="/settings" className="flex items-center gap-2">
                  <IconSettings className="size-4" />
                  Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive focus:text-destructive"
                disabled={isPending}
                onClick={handleLogout}
              >
                <IconLogout className="size-4" />
                {isPending ? "Logging out…" : "Logout"}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
