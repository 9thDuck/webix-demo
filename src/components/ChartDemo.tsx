import { getSalesByProduct } from '../data/sampleData'
import { WebixWidget } from './WebixWidget'

export function ChartDemo() {
  const data = getSalesByProduct()

  const ui: Record<string, unknown> = {
    view: 'chart',
    type: 'bar',
    value: '#quantity#',
    tooltip: {
      template: '#product#: #quantity#',
    },
    xAxis: {
      template: '#product#',
    },
    yAxis: {},
    barWidth: 36,
    radius: 2,
    height: 320,
  }

  return (
    <div className="demo-card">
      <div className="demo-title">Chart</div>
      <WebixWidget ui={ui} data={data} className="webix-host" />
    </div>
  )
}
