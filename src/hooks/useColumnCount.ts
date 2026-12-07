import { useEffect, useState } from 'react'

function getColumnCount() {
  if (window.matchMedia('(max-width: 767px)').matches) return 1
  if (window.matchMedia('(max-width: 1023px)').matches) return 2
  return 3
}

export function useColumnCount() {
  const [columnCount, setColumnCount] = useState(getColumnCount)

  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 767px)')
    const tablet = window.matchMedia('(max-width: 1023px)')
    const update = () => setColumnCount(getColumnCount())

    mobile.addEventListener('change', update)
    tablet.addEventListener('change', update)

    return () => {
      mobile.removeEventListener('change', update)
      tablet.removeEventListener('change', update)
    }
  }, [])

  return columnCount
}
