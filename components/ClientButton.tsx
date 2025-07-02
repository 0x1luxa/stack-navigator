'use client'

import React, { ComponentProps } from 'react'

import { useStore } from '@/lib/store/store'

import { Button } from './ui/button'

interface ButtonProperties extends ComponentProps<'button'> {
  children: React.ReactNode
}

export default function ClientButton({}: ButtonProperties) {
  const { inputValue, increment } = useStore()
  return <Button onClick={() => increment()}>{inputValue}</Button>
}
