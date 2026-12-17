import { Button } from '~/components/ui/button'
import { Input } from '~/components/ui/text-field'
import { SearchWorkspaces } from '~/features/components/home/homeTablePrevArea'

export const HomeTableSearchArea = (props: SearchWorkspaces) => {
  return (
    <div class="flex items-center gap-2">
      <Input
        value={props.keyword()}
        onValueChange={(value) => props.setKeyword(value)}
        placeholder="ワークスペースを検索..."
        class="max-w-sm"
      />

      <Button onClick={props.handleSearch} disabled={props.isSearching()}>
        {props.isSearching() ? '検索中...' : '検索'}
      </Button>
    </div>
  )
}
