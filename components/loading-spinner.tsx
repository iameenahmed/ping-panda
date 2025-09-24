import { VariantProps, cva } from "class-variance-authority";

const spinnerVariants = cva(
  "animate-spin rounded-full border-4 duration-700 border-brand-200 border-t-brand-700",
  {
    variants: {
      size: {
        sm: "size-4 border-2",
        md: "size-6 border-4",
        lg: "size-8 border-4",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

interface LoadingSpinnerProps extends VariantProps<typeof spinnerVariants> {
  className?: string;
}

const LoadingSpinner = ({ size, className }: LoadingSpinnerProps) => {
  return (
    <div className="flex items-center justify-center">
      <div className={spinnerVariants({ size, className })}></div>
    </div>
  );
};
export default LoadingSpinner;
