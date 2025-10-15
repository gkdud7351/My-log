import { createContext, useContext, useEffect, useRef, useState } from "react";

const SelectCtx = createContext(null);

export function Select({ value, defaultValue = "", onValueChange, children, className = "" }) {
  const [open, setOpen] = useState(false);
  const [internal, setInternal] = useState(defaultValue);
  const containerRef = useRef(null);

  // 외부 클릭 닫기
  useEffect(() => {
    function onDocClick(e) {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(e.target)) setOpen(false);
    }
    function onEsc(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  const selected = value !== undefined ? value : internal;

  function setValue(v) {
    if (onValueChange) onValueChange(v);
    else setInternal(v);
    setOpen(false);
  }

  return (
    <SelectCtx.Provider value={{ open, setOpen, selected, setValue }}>
      <div ref={containerRef} className={`relative inline-block w-full ${className}`}>
        {children}
      </div>
    </SelectCtx.Provider>
  );
}

export function SelectTrigger({ className = "", children, ...props }) {
  const { setOpen, open } = useContext(SelectCtx);
  return (
    <button
      type="button"
      onClick={() => setOpen(!open)}
      className={`w-full h-10 px-3 rounded-lg border bg-white text-left hover:bg-gray-50 transition ${className}`}
      aria-haspopup="listbox"
      aria-expanded={open}
      {...props}
    >
      {children}
    </button>
  );
}

export function SelectValue({ placeholder = "Select...", className = "" }) {
  const { selected } = useContext(SelectCtx);
  return (
    <span className={`block truncate ${className}`}>
      {selected ? selected : <span className="text-gray-400">{placeholder}</span>}
    </span>
  );
}

export function SelectContent({ className = "", children }) {
  const { open } = useContext(SelectCtx);
  if (!open) return null;
  return (
    <div
      role="listbox"
      className={`absolute z-50 mt-1 w-full rounded-lg border bg-white shadow-lg max-h-64 overflow-auto ${className}`}
    >
      {children}
    </div>
  );
}

export function SelectItem({ value, className = "", children }) {
  const { selected, setValue } = useContext(SelectCtx);
  const isActive = selected === value;
  return (
    <div
      role="option"
      aria-selected={isActive}
      onClick={() => setValue(value)}
      className={`px-3 py-2 cursor-pointer select-none hover:bg-gray-100 ${
        isActive ? "bg-gray-100 font-medium" : ""
      } ${className}`}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") setValue(value);
      }}
    >
      {children ?? value}
    </div>
  );
}
