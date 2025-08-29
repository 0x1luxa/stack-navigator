import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils/cn'

import { useStackNavigator } from '../StackNavigator'

interface TestScreen3Properties extends ComponentProps<'div'> {}

export const TestScreen3 = (props: TestScreen3Properties) => {
  const { className, ...rest } = props
  const { onSetState } = useStackNavigator()
  return (
    <div
      className={cn('flex h-70 flex-col justify-between', className)}
      {...rest}
    >
      TestScreen3
      <button onClick={() => onSetState('1')}>Go to screen 1</button>
      <button onClick={() => onSetState('2')}>Go to screen 2</button>
    </div>
  )
}
