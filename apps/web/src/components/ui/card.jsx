export function Card({ children, className='' }) { return <div className={'border rounded p-4 ' + className}>{children}</div>; }
export function CardHeader({ children, className='' }) { return <div className={'mb-2 ' + className}>{children}</div>; }
export function CardTitle({ children, className='' }) { return <h3 className={'font-bold text-lg ' + className}>{children}</h3>; }
export function CardContent({ children, className='' }) { return <div className={className}>{children}</div>; }
export function CardFooter({ children, className='' }) { return <div className={'mt-2 ' + className}>{children}</div>; }
