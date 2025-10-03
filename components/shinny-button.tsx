import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
interface ShinnyButtonProps extends React.HTMLAttributes<HTMLAnchorElement> {
  className?: string;
  children?: React.ReactNode;
  href: string;
}

const ShinnyButton = ({
  className,
  children,
  href,
  ...props
}: ShinnyButtonProps) => {
  return (
    <Link
      href={href}
      className={cn(
        "group bg-brand-700 hover:ring-brand-700 relative flex transform items-center justify-center gap-2 overflow-hidden rounded-md border border-white px-8 text-base/7 font-medium whitespace-nowrap text-white transition-all duration-300 hover:ring-2 hover:ring-offset-2 focus:ring-2 focus:ring-offset-2 focus:outline-none",
        className,
      )}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
        <ArrowRight className="size-4 shrink-0 text-white transition-transform duration-300 ease-in-out group-hover:translate-x-[2px]" />
      </span>
      <div className="absolute -top-[50px] -left-[75px] -z-10 h-[155px] w-8 rotate-[35deg] bg-white opacity-20 transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:left-[120%]" />
    </Link>
  );
};
export default ShinnyButton;
