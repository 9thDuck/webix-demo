import type React from 'react'

import { useWebix } from '../hooks/useWebix'

type Props = {
  ui: Record<string, unknown>
  data?: unknown
  className?: string
  style?: React.CSSProperties
}

export function WebixWidget(props: Props) {
  const { ui, data, className, style } = props
  const { containerRef } = useWebix({ ui, data })

  return <div ref={containerRef} className={className} style={style} />
}
