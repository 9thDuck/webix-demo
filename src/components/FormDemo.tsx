import { WebixWidget } from './WebixWidget'

type Props = {
  dataSource: 'Persons' | 'Products' | 'Sales'
  onDataSourceChange: (next: 'Persons' | 'Products' | 'Sales') => void
}

export function FormDemo(props: Props) {
  const { dataSource, onDataSourceChange } = props

  const ui: Record<string, unknown> = {
    view: 'form',
    borderless: false,
    padding: 16,
    elementsConfig: {
      labelWidth: 120,
    },
    elements: [
      {
        view: 'richselect',
        name: 'dataSource',
        label: 'Data source',
        options: ['Persons', 'Products', 'Sales'],
        value: dataSource,
        on: {
          onChange: (value: unknown) => {
            if (value === 'Persons' || value === 'Products' || value === 'Sales') {
              onDataSourceChange(value)
            }
          },
        },
      },
      {
        view: 'text',
        name: 'search',
        label: 'Search',
        placeholder: 'Type to filter (demo)',
      },
      {
        cols: [
          {
            view: 'button',
            value: 'Apply',
            css: 'webix_primary',
            click: () => {
              // placeholder for wiring to real backend or react-query later
            },
          },
          {
            view: 'button',
            value: 'Reset',
            click: () => {
              // placeholder
            },
          },
        ],
      },
    ],
  }

  return (
    <div className="demo-card">
      <div className="demo-title">Report config (Form)</div>
      <WebixWidget ui={ui} className="webix-host" />
    </div>
  )
}
