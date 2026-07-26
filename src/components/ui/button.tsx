import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center",
    "whitespace-nowrap",
    "font-medium",
    "transition-all duration-300 ease-out",
    "focus-visible:outline-none",
    "focus-visible:ring-2",
    "focus-visible:ring-ring",
    "disabled:pointer-events-none",
    "disabled:opacity-50",
    "select-none",
    "rounded-full",
    "active:scale-95",
    "[&_svg]:pointer-events-none",
    "[&_svg]:size-4",
    "[&_svg]:shrink-0",
    "hover:cursor-pointer",
    "active:bg-primary-active",
  ],
  {
    variants: {
      variant: {
        default: [
          "bg-primary",
          "text-background",
          "shadow-lg",
          "hover:bg-primary-hover",
          "hover:scale-[1.02]",
          "hover:shadow-xl",
        ],

        outline: [
          "border",
          "border-border",
          "bg-transparent",
          "text-foreground",
          "hover:bg-surface",
          "hover:border-primary",
        ],

        secondary: [
          "bg-surface",
          "text-foreground",
          "border",
          "border-border",
          "hover:bg-surface-hover",
        ],

        ghost: ["text-foreground", "hover:bg-surface"],

        destructive: ["bg-danger", "text-white", "hover:opacity-90"],

        link: ["text-primary", "underline-offset-4", "hover:underline"],
      },

      size: {
        xs: "h-8 px-3 text-xs",

        sm: "h-10 px-4 text-sm",

        default: "h-11 px-6 text-sm",

        lg: "h-12 px-8 text-base",

        xl: "h-14 px-10 text-lg",

        icon: "size-11",

        "icon-sm": "size-9",

        "icon-lg": "size-14",
      },
    },

    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
