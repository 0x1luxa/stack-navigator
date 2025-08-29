import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils/cn'

export interface StackItemProperties extends ComponentProps<'div'> {
  id: string
}

export const StackItem = (props: StackItemProperties) => {
  const { className, id, children, ...rest } = props
  return (
    <div className={cn('h-60 w-80', className)} {...rest}>
      <span className="text-stroke-100 text-sm">{id}</span>
      {children}
    </div>
  )
}
