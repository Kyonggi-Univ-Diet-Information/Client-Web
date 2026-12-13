import { Slot } from '@radix-ui/react-slot';
import * as React from 'react';

import type { RecipeVariants } from '@vanilla-extract/recipes';

import { cn } from '../lib/cn';
import { buttonRecipe } from './Button.css';

type ButtonVariants = NonNullable<RecipeVariants<typeof buttonRecipe>>;

function buttonVariants(variants?: ButtonVariants) {
  return buttonRecipe(variants ?? {});
}

function Button({
  className,
  variant,
  size,
  asChild = false,
  type = 'button',
  ...props
}: React.ComponentProps<'button'> &
  ButtonVariants & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : 'button';

  return (
    <Comp
      data-slot='button'
      type={asChild ? undefined : type}
      className={cn(buttonRecipe({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
