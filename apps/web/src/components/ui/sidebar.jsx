import { createContext, useContext, useState } from "react";

const SidebarCtx = createContext(null);

export function SidebarProvider({ defaultOpen = true, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <SidebarCtx.Provider value={{ open, setOpen }}>
      <div className="flex w-full min-h-screen">{children}</div>
    </SidebarCtx.Provider>
  );
}

export function Sidebar({ className = "", children }) {
  const { open } = useContext(SidebarCtx);
  return (
    <aside
      className={"transition-all border-r bg-white " + (open ? "w-64" : "w-16") + " " + className}
    >
      {children}
    </aside>
  );
}

export function SidebarHeader({ className = "", children }) {
  return <div className={"px-4 py-3 font-semibold " + className}>{children}</div>;
}

export function SidebarContent({ className = "", children }) {
  return <div className={"px-2 py-2 space-y-2 " + className}>{children}</div>;
}

export function SidebarGroup({ className = "", children }) {
  return <div className={"space-y-1 " + className}>{children}</div>;
}

export function SidebarGroupContent({ className = "", children }) {
  return <div className={"space-y-1 " + className}>{children}</div>;
}

export function SidebarMenu({ className = "", children }) {
  return <nav className={"flex flex-col " + className}>{children}</nav>;
}

export function SidebarMenuItem({ className = "", children }) {
  return <div className={"w-full " + className}>{children}</div>;
}

export function SidebarMenuButton({ className = "", onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={"w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100 transition " + className}
    >
      {children}
    </button>
  );
}

export function SidebarTrigger({ className = "", children = "≡" }) {
  const { open, setOpen } = useContext(SidebarCtx);
  return (
    <button
      type="button"
      onClick={() => setOpen(!open)}
      className={"px-3 py-2 rounded-lg hover:bg-gray-100 " + className}
      aria-label="Toggle sidebar"
    >
      {children}
    </button>
  );
}
