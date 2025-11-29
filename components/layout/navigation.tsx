"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  IconLayoutDashboard,
  IconBook,
  IconAlertTriangle,
  IconUsers,
  IconFileAlert,
  IconUserCircle,
} from "@tabler/icons-react"

const navigation = [
  {
    name: "总览",
    href: "/dashboard",
    icon: IconLayoutDashboard,
  },
  {
    name: "病人画像",
    href: "/dashboard/patient-profile",
    icon: IconUserCircle,
  },
  {
    name: "病种图谱",
    href: "/dashboard/disease-maps",
    icon: IconBook,
  },
  {
    name: "风险管理",
    href: "/dashboard/risk-management",
    icon: IconAlertTriangle,
  },
  {
    name: "护理团队",
    href: "/dashboard/staff",
    icon: IconUsers,
  },
  {
    name: "不良事件",
    href: "/dashboard/adverse-events",
    icon: IconFileAlert,
  },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="border-t">
      <div className="container">
        <div className="flex gap-1">
          {navigation.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors hover:text-foreground",
                  isActive ? "border-primary text-foreground" : "border-transparent text-muted-foreground",
                )}
              >
                <Icon className="size-4" />
                {item.name}
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
