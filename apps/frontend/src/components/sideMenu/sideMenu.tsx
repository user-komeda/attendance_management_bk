import { Item } from '~/components/sideMenu/SideMenuWrap'
import { buttonVariants } from '~/components/ui/button'
import { cn } from '~/lib/utils'

/* v8 ignore next */
const SideMenuLink = (props: {
  href: string
  text: string
  Icon: Item['icon']
}) => (
  <a
    href={props.href}
    class={cn(
      buttonVariants({
        variant: 'ghost',
        size: 'sm',
        class: 'text-sm',
      }),
      'w-full justify-start gap-2',
      'text-muted-foreground hover:text-foreground',
      'dark:hover:bg-muted dark:text-muted-foreground dark:bg-transparent dark:hover:text-white',
      'data-[active]:bg-violet-100 data-[active]:font-semibold data-[active]:text-violet-700 data-[active]:hover:bg-violet-100 data-[active]:hover:text-violet-700',
    )}
  >
    {props.Icon && <props.Icon />}
    <span>{props.text}</span>
  </a>
)

export const SideMenu = (props: Item) => {
  const { title, text, icon: Icon, href, titleOnly } = props

  if (titleOnly) {
    return (
      <div class="space-y-1">
        {title && (
          <div class="text-muted-foreground px-3 pt-4 pb-1 text-xs font-semibold">
            {title}
          </div>
        )}
      </div>
    )
  }

  if (Icon === undefined || href === undefined || text === undefined) {
    return null
  }

  return (
    <div class="space-y-1">
      {title && (
        <div class="text-muted-foreground px-3 pt-4 pb-1 text-xs font-semibold">
          {title}
        </div>
      )}

      <SideMenuLink href={href} text={text} Icon={Icon} />
    </div>
  )
}
