import { cn } from "@/lib/utils";

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
  className?: string;
}

const Heading = ({ children, className, ...props }: HeadingProps) => {
  return (
    <h1
      className={cn(
        "font-heading text-4xl font-semibold tracking-tight text-pretty text-zinc-800 sm:text-5xl",
        className,
      )}
      {...props}
    >
      {children}
    </h1>
  );
};
export default Heading;
