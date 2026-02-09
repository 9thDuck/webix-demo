import { WebixWidget } from './WebixWidget'

export function DashboardLayout() {
  const ui: Record<string, unknown> = {
    rows: [
      {
        view: 'toolbar',
        paddingX: 12,
        elements: [{ view: 'label', label: 'Dashboard layout (GPL-friendly approximation)' }],
      },
      {
        cols: [
          {
            rows: [
              { view: 'template', template: 'Panel A', height: 140, css: 'app-panel' },
              { view: 'template', template: 'Panel B', height: 140, css: 'app-panel' },
            ],
          },
          { view: 'resizer' },
          {
            rows: [
              { view: 'template', template: 'Panel C', height: 140, css: 'app-panel' },
              { view: 'template', template: 'Panel D', height: 140, css: 'app-panel' },
            ],
          },
        ],
      },
    ],
  }

  return (
    <div className="demo-card">
      <div className="demo-title">Layout</div>
      <WebixWidget ui={ui} className="webix-host" />
    </div>
  )
}
