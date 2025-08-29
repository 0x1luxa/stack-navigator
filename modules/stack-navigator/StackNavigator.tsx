'use client'

import {
  AnimatePresence,
  motion,
  MotionConfig,
  useReducedMotion
} from 'framer-motion'
import React, {
  ComponentProps,
  createContext,
  useContext,
  useState
} from 'react'
import { useMeasure, useStateList } from 'react-use'

import { cn } from '@/lib/utils/cn'

import { StackItemProperties } from './StackItem'

interface StackNavigatorProperties extends ComponentProps<'div'> {}

const variants = {
  initial: (direction: number) => ({
    x: `${110 * direction}%`,
    opacity: 0,
    scale: 0.9
  }),
  animate: { opacity: 1, x: 0, scale: 1 },
  exit: (direction: number) => ({
    x: `${-110 * direction}%`,
    opacity: 0,
    scale: 0.9
  })
}

const preferReducedMotionVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 }
}

const Context = createContext<{
  onNext: () => void
  onPrevious: () => void
  onSetState: (id: string) => void
  state: React.ReactElement<StackItemProperties>
}>({
  onNext: () => {},
  onPrevious: () => {},
  onSetState: () => {},
  state: {} as React.ReactElement<StackItemProperties>
})

export const StackNavigator = (props: StackNavigatorProperties) => {
  const { className, children } = props

  const items = React.Children.toArray(
    children
  ) as React.ReactElement<StackItemProperties>[]

  const { state, setState, prev, next, currentIndex } =
    useStateList(items)

  const [direction, setDirection] = useState(1)
  const [reference, bounds] = useMeasure<HTMLDivElement>()

  const preferReducedMotion = useReducedMotion()

  const onNext = () => {
    setDirection(1)
    next()
  }
  const onPrevious = () => {
    setDirection(-1)
    prev()
  }
  const onSetState = (id: string) => {
    const index = items.findIndex((item) => item.props.id === id)
    setDirection(index > currentIndex ? 1 : -1)
    setState(items[index])
  }

  return (
    <Context.Provider
      value={{ onNext, onPrevious, onSetState, state }}
    >
      <MotionConfig
        transition={{
          duration: 0.5,
          type: 'spring',
          bounce: 0
        }}
      >
        <div
          className={cn(
            'relative h-80 w-full max-lg:px-4 lg:mx-auto lg:w-[33.75rem]',
            className
          )}
        >
          <AnimatePresence>
            <motion.div
              key="stack"
              className="border-stroke-100 relative z-10 h-full overflow-hidden rounded-3xl border"
              initial={{
                scale: 0.9,
                opacity: 0
              }}
              animate={
                bounds.height
                  ? {
                      height: bounds.height,
                      scale: 1,
                      opacity: 1,
                      transition: {
                        duration: 0.37,
                        ease: [0.25, 1, 0.5, 1]
                      }
                    }
                  : {}
              }
            >
              <div ref={reference} className="bg-white-100">
                <AnimatePresence
                  mode="popLayout"
                  custom={direction}
                  initial={false}
                >
                  <motion.div
                    className="px-1"
                    custom={direction}
                    key={state.props.id}
                    variants={
                      preferReducedMotion
                        ? preferReducedMotionVariants
                        : variants
                    }
                    initial="initial"
                    animate="animate"
                    exit="exit"
                  >
                    {/* <StackItem {...state.props} /> */}
                    {state}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </MotionConfig>
    </Context.Provider>
  )
}

export const useStackNavigator = () => {
  const context = useContext(Context)
  if (!context) {
    throw new Error(
      'useStackNavigatorContext must be used within a StackNavigator'
    )
  }
  return context
}
