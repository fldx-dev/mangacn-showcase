"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  BookOpenIcon,
  FolderOpenIcon,
  HouseIcon,
  LayoutDashboardIcon,
  PenToolIcon,
  Settings2Icon,
} from "lucide-react";
import * as React from "react";
import { AppSidebar } from "@/components/app-sidebar";
import { useSidebar } from "@/components/ui/sidebar";
import { signOut } from "@/app/actions";
import { APP_NAV } from "@/lib/nav";
import { STUDIO } from "@/lib/site";

// sidebar-08's AppSidebar with Studio's data. A client component, since the page cannot pass
// the account menu's handlers to the client sidebar.

const ICONS: Record<(typeof APP_NAV)[number]["url"], React.ReactNode> = {
  "/app": <LayoutDashboardIcon />,
  "/app/files": <FolderOpenIcon />,
  "/app/settings": <Settings2Icon />,
};

export function StudioSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { setOpenMobile } = useSidebar();

  // On a phone the sidebar is a sheet, and with client-side links the layout (and the open
  // sheet) stays across a navigation: close it when the route changes (see FINDINGS.md).
  React.useEffect(() => {
    setOpenMobile(false);
  }, [pathname, setOpenMobile]);

  return (
    <AppSidebar
      collapsible="icon"
      brand={{
        name: STUDIO.name,
        plan: STUDIO.tagline,
        url: "/app",
        logo: <PenToolIcon className="size-4" />,
      }}
      navMain={APP_NAV.map((item) => ({
        title: item.title,
        url: item.url,
        icon: ICONS[item.url],
        isActive: pathname === item.url,
      }))}
      projects={[{ name: STUDIO.series, url: "/app/files", icon: <BookOpenIcon /> }]}
      navSecondary={[{ title: "Studio home page", url: "/", icon: <HouseIcon /> }]}
      user={{ name: STUDIO.creator.name, email: STUDIO.creator.email, avatar: "" }}
      userActions={{
        onAccount: () => router.push("/app/settings"),
        onNotifications: () => router.push("/app/settings"),
        onLogout: () => void signOut(),
      }}
    />
  );
}
