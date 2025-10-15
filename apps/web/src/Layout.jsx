import { NavLink } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Home, BookOpen, Wallet, FolderGit2, GraduationCap } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

const navigationItems = [
  {
    title: "홈",
    url: createPageUrl("Dashboard"),
    icon: Home,
    color: "from-indigo-500 to-purple-500",
  },
  {
    title: "다이어리",
    url: createPageUrl("Diary"),
    icon: BookOpen,
    color: "from-pink-500 to-rose-500",
  },
  {
    title: "가계부",
    url: createPageUrl("Budget"),
    icon: Wallet,
    color: "from-emerald-500 to-teal-500",
  },
  {
    title: "프로젝트",
    url: createPageUrl("Projects"),
    icon: FolderGit2,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "학습 노트",
    url: createPageUrl("StudyNotes"),
    icon: GraduationCap,
    color: "from-amber-500 to-orange-500",
  },
];

export default function Layout({ children }) {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <Sidebar className="border-r border-gray-200/50 backdrop-blur-sm bg-white/80">
          <SidebarHeader className="border-b border-gray-200/50 p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <span className="text-white font-bold text-lg">Dev</span>
              </div>
              <div>
                <h2 className="font-bold text-gray-900 text-lg">개발 블로그</h2>
                <p className="text-xs text-gray-500">나만의 공간</p>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent className="p-3">
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu className="space-y-2">
                  {navigationItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        className="group relative overflow-hidden rounded-xl transition-all duration-300"
                      >
                        <NavLink
                          to={item.url}
                          className={({ isActive }) =>
                            `${
                              isActive
                                ? `bg-gradient-to-r ${item.color} text-white shadow-lg shadow-indigo-500/25`
                                : "hover:bg-gray-50"
                            } flex items-center gap-4 px-4 py-3`
                          }
                        >
                          {({ isActive }) => (
                            <>
                              <item.icon
                                className={`w-5 h-5 transition-transform duration-300 ${
                                  isActive ? "scale-110" : "group-hover:scale-110"
                                }`}
                              />
                              <span className="font-medium">{item.title}</span>
                            </>
                          )}
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <main className="flex-1 flex flex-col overflow-hidden">
          <header className="bg-white/70 backdrop-blur-lg border-b border-gray-200/50 px-6 py-4 md:hidden sticky top-0 z-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">Dev</span>
                </div>
                <h1 className="text-lg font-bold text-gray-900">개발 블로그</h1>
              </div>
              <SidebarTrigger className="hover:bg-gray-100 p-2 rounded-lg transition-colors duration-200" />
            </div>
          </header>

          <div className="flex-1 overflow-auto">{children}</div>
        </main>
      </div>
    </SidebarProvider>
  );
}
