import * as React from "react"
import { cx } from "../../lib/utils"
import styles from "./button.module.css"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg" | "icon";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cx(
                    styles.btn,
                    styles[variant],
                    styles[size],
                    className
                )}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"
