import * as React from "react"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

import { SearchForm } from "@/components/search-form"
import { VersionSwitcher } from "@/components/version-switcher"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"

// This is sample data.
const data = {
  versions: ["Admin"],
  navMain: [
    {
      title: "My Accounts",
      url: "/accounts",
      items: [
        {
          title: "List Accounts",
          url: "/accounts",
          isActive: false
        },
      ],
    },
    {
      title: "Customers",
      url: "/customers",
      items: [
        {
          title: "List Customers",
          url: "/customers",
          isActive: false
        },
      ],
    },
    {
      title: "Products",
      url: "/products",
      items: [
        {
          title: "List Products",
          url: "/products",
          isActive: false
        },
      ],
    },
    {
      title: "Suppliers",
      url: "/suppliers",
      items: [
        {
          title: "List Suppliers",
          url: "/suppliers",
          isActive: false
        },
      ],
    },
    {
      title: "Purchase",
      url: "/purchase",
      items: [
        {
          title: "List Purchase Orders",
          url: "/purchase",
          isActive: false
        },
        {
          title: "Create Purchase Order",
          url: "/purchase/new",
          isActive: false
        },
      ],
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <VersionSwitcher
          versions={data.versions}
          defaultVersion={data.versions[0]}
        />
        <SearchForm />
      </SidebarHeader>
      <SidebarContent className="gap-0">
        {/* We create a collapsible SidebarGroup for each parent. */}
        {data.navMain.map((item) => (
          <Collapsible
            key={item.title}
            title={item.title}
            defaultOpen
            className="group/collapsible"
          >
            <SidebarGroup>
              <SidebarGroupLabel
                asChild
                className="group/label text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground text-sm"
              >
                <CollapsibleTrigger>
                  {item.title}{" "}
                  <ChevronRight className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
                </CollapsibleTrigger>
              </SidebarGroupLabel>
              <CollapsibleContent>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {item.items.map((item) => (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton asChild isActive={item.isActive}>
                          <Link href={item.url}>{item.title}</Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </CollapsibleContent>
            </SidebarGroup>
          </Collapsible>
        ))}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
