import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils/cn'

import { useStackNavigator } from '../StackNavigator'

interface TestScreen2Properties extends ComponentProps<'div'> {}

export const TestScreen2 = (props: TestScreen2Properties) => {
  const { className, ...rest } = props
  const { onPrevious } = useStackNavigator()
  return (
    <div
      className={cn('flex h-70 flex-col justify-between', className)}
      {...rest}
    >
      TestScreen2
      <button onClick={onPrevious}>Go to screen 1</button>
    </div>
  )
}
