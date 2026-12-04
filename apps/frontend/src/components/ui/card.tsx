import type { ComponentProps } from '@solidjs/web'
import type { Component } from 'solid-js'
import { omit } from 'solid-js'

import { cn } from '~/lib/utils'

const Card: Component<ComponentProps<'div'>> = (props) => {
  const others = omit(props, 'class')
  return (
    <div
      class={cn(
        'bg-card text-card-foreground rounded-lg border shadow-sm',
        props.class,
      )}
      {...others}
    />
  )
}

const CardHeader: Component<ComponentProps<'div'>> = (props) => {
  const others = omit(props, 'class')
  return (
    <div class={cn('flex flex-col space-y-1.5 p-6', props.class)} {...others} />
  )
}

const CardTitle: Component<ComponentProps<'h3'>> = (props) => {
  const others = omit(props, 'class')
  return (
    <h3
      class={cn(
        'text-lg leading-none font-semibold tracking-tight',
        props.class,
      )}
      {...others}
    />
  )
}

const CardDescription: Component<ComponentProps<'p'>> = (props) => {
  const others = omit(props, 'class')
  return (
    <p class={cn('text-muted-foreground text-sm', props.class)} {...others} />
  )
}

const CardContent: Component<ComponentProps<'div'>> = (props) => {
  const others = omit(props, 'class')
  return <div class={cn('p-6 pt-0', props.class)} {...others} />
}

const CardFooter: Component<ComponentProps<'div'>> = (props) => {
  const others = omit(props, 'class')
  return (
    <div class={cn('flex items-center p-6 pt-0', props.class)} {...others} />
  )
}

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent }
