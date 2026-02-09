import { useEffect, useRef } from 'react'
import * as webix from 'webix'

type WebixData = unknown

type WebixInstance = {
  destructor: () => void
  setValues?: (data: unknown) => void
  parse?: (data: unknown) => void
  setValue?: (data: unknown) => void
  clearAll?: () => void
  adjust?: () => void
}

type WebixUiConfig = Record<string, unknown>

function setWebixData(instance: WebixInstance, data: WebixData) {
  if (data == null) return

  if (typeof instance.setValues === 'function') {
    instance.setValues(data)
    return
  }

  if (typeof instance.parse === 'function') {
    if (typeof instance.clearAll === 'function') instance.clearAll()
    instance.parse(data)
    return
  }

  if (typeof instance.setValue === 'function') {
    instance.setValue(data)
  }
}

export function useWebix<TInstance extends WebixInstance = WebixInstance>(params: {
  ui: WebixUiConfig
  data?: WebixData
  onReady?: (instance: TInstance) => void
}) {
  const { ui, data, onReady } = params

  const containerRef = useRef<HTMLDivElement | null>(null)
  const instanceRef = useRef<TInstance | null>(null)
  const uiRef = useRef<WebixUiConfig>(ui)

  // Keep latest ui for potential future use without retriggering mount
  useEffect(() => {
    uiRef.current = ui
  }, [ui])

  // Mount / unmount
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let cancelled = false

    let resizeObserver: ResizeObserver | null = null

    webix.ready(() => {
      if (cancelled) return
      if (!containerRef.current) return
      if (instanceRef.current) return

      const created = webix.ui(
        {
          ...uiRef.current,
          container,
        } as unknown as Record<string, unknown>,
      ) as unknown as TInstance

      instanceRef.current = created
      if (data !== undefined) setWebixData(created, data)
      onReady?.(created)

      if (typeof created.adjust === 'function') {
        resizeObserver = new ResizeObserver(() => {
          instanceRef.current?.adjust?.()
        })
        resizeObserver.observe(container)
      }
    })

    return () => {
      cancelled = true
      resizeObserver?.disconnect()
      resizeObserver = null

      if (instanceRef.current) {
        instanceRef.current.destructor()
        instanceRef.current = null
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Data updates
  useEffect(() => {
    if (!instanceRef.current) return
    if (data === undefined) return
    setWebixData(instanceRef.current, data)
  }, [data])

  return {
    containerRef,
    instanceRef,
  }
}