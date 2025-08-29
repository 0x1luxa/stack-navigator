import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils/cn'

import { useStackNavigator } from '../StackNavigator'

interface TestScreen1Properties extends ComponentProps<'div'> {}

export const TestScreen1 = (props: TestScreen1Properties) => {
  const { className, ...rest } = props
  const { onNext, onPrevious, onSetState, state } =
    useStackNavigator()
  return (
    <div
      className={cn('flex h-80 flex-col justify-between', className)}
      {...rest}
    >
      TestScreen1
      <button onClick={onNext}>Go to screen 2</button>
      <button onClick={() => onSetState('3')}>Go to screen 3</button>
    </div>
  )
}
