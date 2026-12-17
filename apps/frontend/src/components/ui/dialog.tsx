import type { ComponentProps } from '@solidjs/web'
import type { Component } from 'solid-js'
import { omit } from 'solid-js'

import {
  Dialog as SdkDialog,
  DialogTrigger as SdkDialogTrigger,
  DialogBackdrop as SdkDialogBackdrop,
  DialogContent as SdkDialogContent,
  DialogClose as SdkDialogClose,
  DialogTitle as SdkDialogTitle,
  DialogDescription as SdkDialogDescription,
} from '@ui-sdk/solid/dialog'

import { cn } from '~/lib/utils'

type DialogAnimation = 'default' | 'none'

const dialogOverlayAnimationClass: Record<DialogAnimation, string> = {
  default:
    'data-open:animate-in data-ending-style:animate-out data-ending-style:fade-out-0 data-open:fade-in-0',
  none: '',
}

const dialogContentAnimationClass: Record<DialogAnimation, string> = {
  default:
    'duration-200 data-open:animate-in data-ending-style:animate-out data-ending-style:fade-out-0 data-open:fade-in-0 data-ending-style:zoom-out-95 data-open:zoom-in-95 data-ending-style:slide-out-to-left-1/2 data-ending-style:slide-out-to-top-[48%] data-open:slide-in-from-left-1/2 data-open:slide-in-from-top-[48%]',
  none: '',
}

const Dialog = SdkDialog
const DialogTrigger = SdkDialogTrigger

type DialogOverlayProps = Omit<
  ComponentProps<typeof SdkDialogBackdrop>,
  'class'
> & {
  class?: string
  animation?: DialogAnimation
}

const DialogOverlay = (props: DialogOverlayProps) => {
  const rest = omit(props, 'class', 'animation')
  return (
    <SdkDialogBackdrop
      class={cn(
        'bg-background/80 fixed inset-0 z-50',
        dialogOverlayAnimationClass[props.animation ?? 'default'],
        props.class,
      )}
      {...rest}
    />
  )
}

type DialogContentProps = Omit<
  ComponentProps<typeof SdkDialogContent>,
  'class' | 'children'
> & {
  class?: string
  children?: import('@solidjs/web').JSX.Element
  animation?: DialogAnimation
}

const DialogContent = (props: DialogContentProps) => {
  const rest = omit(props, 'class', 'children', 'animation')
  return (
    <>
      <DialogOverlay animation={props.animation} />
      <SdkDialogContent
        class={cn(
          'bg-background fixed top-1/2 left-1/2 z-50 grid max-h-screen w-full max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 overflow-y-auto border p-6 shadow-lg sm:rounded-lg',
          dialogContentAnimationClass[props.animation ?? 'default'],
          props.class,
        )}
        {...rest}
      >
        {props.children}
        <SdkDialogClose class="ring-offset-background focus:ring-ring data-open:bg-accent data-open:text-muted-foreground absolute top-4 right-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-none disabled:pointer-events-none">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="size-4"
          >
            <path d="M18 6l-12 12" />
            <path d="M6 6l12 12" />
          </svg>
          <span class="sr-only">Close</span>
        </SdkDialogClose>
      </SdkDialogContent>
    </>
  )
}

const DialogHeader: Component<ComponentProps<'div'>> = (props) => {
  const rest = omit(props, 'class')
  return (
    <div
      class={cn(
        'flex flex-col space-y-1.5 text-center sm:text-left',
        props.class,
      )}
      {...rest}
    />
  )
}

const DialogFooter: Component<ComponentProps<'div'>> = (props) => {
  const rest = omit(props, 'class')
  return (
    <div
      class={cn(
        'flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2',
        props.class,
      )}
      {...rest}
    />
  )
}

type DialogTitleProps = Omit<ComponentProps<typeof SdkDialogTitle>, 'class'> & {
  class?: string
}

const DialogTitle = (props: DialogTitleProps) => {
  const rest = omit(props, 'class')
  return (
    <SdkDialogTitle
      class={cn(
        'text-lg leading-none font-semibold tracking-tight',
        props.class,
      )}
      {...rest}
    />
  )
}

type DialogDescriptionProps = Omit<
  ComponentProps<typeof SdkDialogDescription>,
  'class'
> & { class?: string }

const DialogDescription = (props: DialogDescriptionProps) => {
  const rest = omit(props, 'class')
  return (
    <SdkDialogDescription
      class={cn('text-muted-foreground text-sm', props.class)}
      {...rest}
    />
  )
}

export {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
}
