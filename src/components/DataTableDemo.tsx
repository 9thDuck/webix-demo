import { persons, products, sales } from '../data/sampleData'
import { WebixWidget } from './WebixWidget'

type Props = {
  dataSource: 'Persons' | 'Products' | 'Sales'
}

export function DataTableDemo(props: Props) {
  const { dataSource } = props

  const { ui, data } = (() => {
    if (dataSource === 'Persons') {
      return {
        ui: {
          view: 'datatable',
          autoheight: true,
          select: true,
          editable: false,
          columns: [
            { id: 'id', header: 'ID', width: 70 },
            { id: 'name', header: 'Name', fillspace: 1 },
            { id: 'email', header: 'Email', fillspace: 2 },
            { id: 'age', header: 'Age', width: 80 },
          ],
        },
        data: persons,
      }
    }

    if (dataSource === 'Products') {
      return {
        ui: {
          view: 'datatable',
          autoheight: true,
          select: true,
          editable: false,
          columns: [
            { id: 'id', header: 'ID', width: 70 },
            { id: 'name', header: 'Product', fillspace: 1 },
            { id: 'category', header: 'Category', width: 140 },
            { id: 'price', header: 'Price', width: 120, format: (v: number) => `$${v.toFixed(2)}` },
          ],
        },
        data: products,
      }
    }

    return {
      ui: {
        view: 'datatable',
        autoheight: true,
        select: true,
        editable: false,
        columns: [
          { id: 'id', header: 'ID', width: 80 },
          { id: 'productId', header: 'Product ID', width: 120 },
          { id: 'personId', header: 'Person ID', width: 120 },
          { id: 'quantity', header: 'Qty', width: 80 },
          { id: 'date', header: 'Date', width: 140 },
        ],
      },
      data: sales,
    }
  })()

  return (
    <div className="demo-card">
      <div className="demo-title">Table</div>
      <WebixWidget key={dataSource} ui={ui} data={data} className="webix-host" />
    </div>
  )
}
