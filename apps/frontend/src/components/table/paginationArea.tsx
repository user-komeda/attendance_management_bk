import {
  PaginationButtonsProps,
  PaginationProps,
  PaginationSelectProps,
} from '~/components/table/type/type'
import { Button } from '~/components/ui/button'

const PaginationSelect = (props: PaginationSelectProps) => {
  return (
    <div class="text-muted-foreground flex items-center gap-2 text-sm">
      <span>表示件数</span>

      <select
        class="border-input bg-background h-8 rounded-md border px-2 text-sm"
        value={props.pagination().pageSize}
        onChange={(e) => {
          props.handlePageSizeChange(Number(e.currentTarget.value))
        }}
      >
        <option value="5">5件</option>
        <option value="10">10件</option>
        <option value="20">20件</option>
        <option value="50">50件</option>
      </select>
    </div>
  )
}

const PaginationButtons = (props: PaginationButtonsProps) => {
  return (
    <div class="flex items-center gap-4">
      <div class="text-muted-foreground text-sm">
        {props.pagination().pageIndex + 1} / {props.pageCount()} ページ
      </div>

      <div class="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => props.handlePreviousPage()}
          disabled={!props.canPreviousPage()}
        >
          Previous
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={() => props.handleNextPage()}
          disabled={!props.canNextPage()}
        >
          Next
        </Button>
      </div>
    </div>
  )
}

export const PaginationArea = (props: PaginationProps) => {
  return (
    <div class="flex items-center justify-between py-2">
      <PaginationSelect
        pagination={props.pagination}
        handlePageSizeChange={props.handlePageSizeChange}
      />
      <PaginationButtons
        pagination={props.pagination}
        pageCount={props.pageCount}
        canPreviousPage={props.canPreviousPage}
        canNextPage={props.canNextPage}
        handlePreviousPage={props.handlePreviousPage}
        handleNextPage={props.handleNextPage}
      />
    </div>
  )
}
