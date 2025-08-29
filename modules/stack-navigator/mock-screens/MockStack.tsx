'use client'

import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils/cn'

import { StackNavigator } from '../StackNavigator'
import { TestScreen1 } from './TestScreen1'
import { TestScreen2 } from './TestScreen2'
import { TestScreen3 } from './TestScreen3'

interface MockStackProperties extends ComponentProps<'div'> {}

export const MockStack = (props: MockStackProperties) => {
  const { className, ...rest } = props
  return (
    <StackNavigator className={cn('', className)} {...rest}>
      <TestScreen1 id="1" />
      <TestScreen2 id="2" />
      <TestScreen3 id="3" />
    </StackNavigator>
  )
}
