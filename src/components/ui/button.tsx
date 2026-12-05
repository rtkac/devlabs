import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { Slot } from 'radix-ui'

/**
 * shadcn/ui Button whose variants resolve to the kit's one button pair (`.btn--primary`,
 * `.btn--secondary`). The look itself (solid, pill, arrow...) is dealt once on `<html data-buttons>`.
 */
const buttonVariants = cva('btn', {
  variants: {
    variant: { default: 'btn--primary', secondary: 'btn--secondary' },
    size: { default: '', xl: 'btn--xl btn--wide' },
  },
  defaultVariants: { variant: 'default', size: 'default' },
})

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : 'button'
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Button, buttonVariants }
