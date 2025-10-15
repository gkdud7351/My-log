import { createContext, useContext, useState } from "react";

const TabsCtx = createContext(null);

export function Tabs({ value, defaultValue = "", onValueChange, children, className = "" }) {
  const [internal, setInternal] = useState(defaultValue);

  const selected = value !== undefined ? value : internal;

  function setValue(v) {
    if (onValueChange) onValueChange(v);
    else setInternal(v);
  }

  return (
    <TabsCtx.Provider value={{ selected, setValue }}>
      <div className={`w-full ${className}`}>{children}</div>
    </TabsCtx.Provider>
  );
}

export function TabsList({ className = "", children }) {
  return (
    <div className={`flex gap-2 rounded-lg border bg-gray-50 p-1 ${className}`}>{children}</div>
  );
}

export function TabsTrigger({ value, className = "", children }) {
  const { selected, setValue } = useContext(TabsCtx);
  const active = selected === value;
  return (
    <button
      type="button"
      onClick={() => setValue(value)}
      className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition 
        ${active ? "bg-white shadow text-gray-900" : "text-gray-500 hover:text-gray-700"} 
        ${className}`}
    >
      {children}
    </button>
  );
}
