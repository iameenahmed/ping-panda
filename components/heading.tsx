import { cn } from "@/utils/cn";

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
  className?: string;
}

const Heading = ({ children, className, ...props }: HeadingProps) => {
  return (
    <h1
      className={cn(
        "text-4xl sm:text-5xl font-heading tracking-tight font-semibold text-pretty text-zinc-800",
        className
      )}
      {...props}
    >
      {children}
    </h1>
  );
};
export default Heading;
