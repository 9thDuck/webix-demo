import './App.css'

import { useCallback, useMemo, useState } from 'react'

import { ChartDemo } from './components/ChartDemo'
import { DashboardLayout } from './components/DashboardLayout'
import { DataTableDemo } from './components/DataTableDemo'
import { FormDemo } from './components/FormDemo'

function App() {

  const [dataSource, setDataSource] = useState<'Persons' | 'Products' | 'Sales'>('Persons')

  const handleDataSourceChange = useCallback((next: 'Persons' | 'Products' | 'Sales') => {
    setDataSource(next)
  }, [])

  const dataSourceLabel = useMemo(() => `Data source: ${dataSource}`, [dataSource])

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Webix Demo</h1>
        <div className="app-subtitle">{dataSourceLabel}</div>
      </header>

      <main className="app-main">
        <section className="app-grid">
          <div className="app-col">
            <FormDemo dataSource={dataSource} onDataSourceChange={handleDataSourceChange} />
            <ChartDemo />
          </div>
          <div className="app-col">
            <DataTableDemo dataSource={dataSource} />
            <DashboardLayout />
          </div>
        </section>

        <section className="app-note">
          <strong>Note:</strong> Report Manager, Pivot, and Dashboard widgets are Webix PRO-only. This page demonstrates the React+Webix integration layer using GPL widgets.
        </section>
      </main>
    </div>
  )
}

export default App
