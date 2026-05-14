import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
  variant?: "default" | "outline" | "ghost"
  size?: "default" | "sm" | "lg" | "icon"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    
    // Custom variants logic for simplicity instead of class-variance-authority
    let variantClasses = ""
    switch (variant) {
      case "default":
        variantClasses = "bg-primary text-primary-foreground hover:bg-primary/90"
        break
      case "outline":
        variantClasses = "border border-input bg-background hover:bg-accent hover:text-accent-foreground"
        break
      case "ghost":
        variantClasses = "hover:bg-accent hover:text-accent-foreground"
        break
    }

    let sizeClasses = ""
    switch (size) {
      case "default":
        sizeClasses = "h-10 px-4 py-2"
        break
      case "sm":
        sizeClasses = "h-9 rounded-md px-3"
        break
      case "lg":
        sizeClasses = "h-11 rounded-md px-8"
        break
      case "icon":
        sizeClasses = "h-10 w-10"
        break
    }

    return (
      <Comp
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
          variantClasses,
          sizeClasses,
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
