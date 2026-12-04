import { omit } from 'solid-js'

import type { ComponentProps } from '@solidjs/web'
import type { Component } from 'solid-js'

import { cn } from '~/lib/utils'

const Table: Component<ComponentProps<'table'>> = (props) => {
  const others = omit(props, 'class')
  return (
    <div class="relative w-full overflow-auto">
      <table
        class={cn('w-full caption-bottom text-sm', props.class)}
        {...others}
      />
    </div>
  )
}

const TableHeader: Component<ComponentProps<'thead'>> = (props) => {
  const others = omit(props, 'class')
  return <thead class={cn('[&_tr]:border-b', props.class)} {...others} />
}

const TableBody: Component<ComponentProps<'tbody'>> = (props) => {
  const others = omit(props, 'class')
  return (
    <tbody class={cn('[&_tr:last-child]:border-0', props.class)} {...others} />
  )
}

const TableFooter: Component<ComponentProps<'tfoot'>> = (props) => {
  const others = omit(props, 'class')
  return (
    <tfoot
      class={cn('bg-primary text-primary-foreground font-medium', props.class)}
      {...others}
    />
  )
}

const TableRow: Component<ComponentProps<'tr'>> = (props) => {
  const others = omit(props, 'class')
  return (
    <tr
      class={cn(
        'hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors',
        props.class,
      )}
      {...others}
    />
  )
}

const TableHead: Component<ComponentProps<'th'>> = (props) => {
  const others = omit(props, 'class')
  return (
    <th
      class={cn(
        'text-muted-foreground h-10 px-2 text-left align-middle font-medium [&:has([role=checkbox])]:pr-0',
        props.class,
      )}
      {...others}
    />
  )
}

const TableCell: Component<ComponentProps<'td'>> = (props) => {
  const others = omit(props, 'class')
  return (
    <td
      class={cn('p-2 align-middle [&:has([role=checkbox])]:pr-0', props.class)}
      {...others}
    />
  )
}

const TableCaption: Component<ComponentProps<'caption'>> = (props) => {
  const others = omit(props, 'class')
  return (
    <caption
      class={cn('text-muted-foreground mt-4 text-sm', props.class)}
      {...others}
    />
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}
