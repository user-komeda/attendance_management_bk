import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import type { JSX } from '@solidjs/web'

import { FieldTypeSelect } from '~/features/components/workspaces/contentApi/schemaConfigSelectParts'

vi.mock('~/components/ui/select', () => ({
  Select: (props: {
    children: JSX.Element
    name: string
    placeholder: string
  }) => (
    <div
      data-testid="select"
      data-name={props.name}
      data-placeholder={props.placeholder}
    >
      {props.children}
    </div>
  ),
  SelectContent: (props: { children: JSX.Element }) => (
    <div data-testid="select-content">{props.children}</div>
  ),
  SelectItem: (props: { children: JSX.Element; value: string }) => (
    <div data-value={props.value}>{props.children}</div>
  ),
  SelectTrigger: (props: { id: string; children: JSX.Element }) => (
    <div data-testid={props.id}>{props.children}</div>
  ),
  SelectValue: () => <div />,
}))

describe('FieldTypeSelect', () => {
  it('セレクト要素を表示すること', () => {
    render(() => (
      <FieldTypeSelect
        id="fields-0-fieldType"
        name="fields[0][fieldType]"
        result={undefined}
      />
    ))

    expect(screen.getByText('種類')).toBeInTheDocument()
    expect(screen.getByTestId('select')).toBeInTheDocument()
    expect(screen.getByTestId('fields-0-fieldType')).toBeInTheDocument()
    expect(screen.getByTestId('select-content')).toBeInTheDocument()
    expect(screen.getByText('テキスト')).toBeInTheDocument()
  })

  it('各フィールド種類に対応する値を渡すこと', () => {
    render(() => (
      <FieldTypeSelect id="field-type" name="fieldType" result={undefined} />
    ))

    expect(screen.getByText('テキスト')).toHaveAttribute('data-value', 'text')
    expect(screen.getByText('テキストエリア')).toHaveAttribute(
      'data-value',
      'textarea',
    )
    expect(screen.getByText('リッチエディタ')).toHaveAttribute(
      'data-value',
      'richEditor',
    )
    expect(screen.getByText('画像')).toHaveAttribute('data-value', 'image')
    expect(screen.getByText('数値')).toHaveAttribute('data-value', 'number')
    expect(screen.getByText('真偽値')).toHaveAttribute('data-value', 'boolean')
  })

  it('fieldTypeのエラーがある場合はメッセージを表示すること', () => {
    render(() => (
      <FieldTypeSelect
        id="fields-0-fieldType"
        name="fields[0][fieldType]"
        result={{
          ok: false,
          fieldErrors: [
            {
              key: 'fields',
              path: [{ key: 'fields' }, { key: 0 }, { key: 'fieldType' }],
              message: '種類を選択してください',
            },
          ],
          message: '',
        }}
      />
    ))

    expect(screen.getByText('種類を選択してください')).toBeInTheDocument()
  })

  it('エラーがない場合はエラーメッセージを表示しないこと', () => {
    render(() => (
      <FieldTypeSelect
        id="fields-0-fieldType"
        name="fields[0][fieldType]"
        result={{ ok: true }}
      />
    ))

    expect(screen.queryByText('種類を選択してください')).not.toBeInTheDocument()
  })
})
