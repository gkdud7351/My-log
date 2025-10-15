export function Button({ children, className = '', ...props }) {
  return <button className={"px-3 py-2 rounded border " + className} {...props}>{children}</button>;
}
