import type { Item, Parameters, PlotBlock, Result } from '../core/types'

type Interval = { left: number; right: number }
const fmt = new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 1 })

function merge(intervals: Interval[]): Interval[] {
  const sorted = [...intervals].sort((a, b) => a.left - b.left)
  const merged: Interval[] = []
  for (const interval of sorted) {
    const last = merged.at(-1)
    if (last && interval.left <= last.right) last.right = Math.max(last.right, interval.right)
    else merged.push({ ...interval })
  }
  return merged
}

function overlap(first: Interval, second: Interval) {
  return Math.max(0, Math.min(first.right, second.right) - Math.max(first.left, second.left))
}

export function evaluate(items: Item[], parameters: Parameters): Result {
  const observer = Number(parameters.observer)
  const projectionRatio = 1 + Number(parameters.separation) / Number(parameters.distance)
  const minimum = Number(parameters.minimum)
  const project = (x: number) => observer + (x - observer) * projectionRatio
  const panels = items.map(item => {
    const center = Number(item.values.center)
    const width = Number(item.values.width)
    return { item, width, left: center - width / 2, right: center + width / 2 }
  })
  const foreground = panels.filter(panel => panel.item.values.rail === '前杆')
    .map(panel => ({ ...panel, left: project(panel.left), right: project(panel.right) }))
  const cover = merge(foreground)
  const rows = panels.filter(panel => panel.item.values.rail === '后杆').map(panel => {
    const hidden = Math.min(panel.width, cover.reduce((total, interval) => total + overlap(interval, panel), 0))
    const visible = 100 * (1 - hidden / panel.width)
    const blockers = foreground.filter(interval => overlap(interval, panel) > 0).map(interval => interval.item.name)
    return { ...panel, hidden, visible, blockers }
  })
  const blocked = rows.filter(row => row.visible < minimum)
  const worst = rows.length ? Math.min(...rows.map(row => row.visible)) : null
  const points = [...foreground, ...rows]
  const minX = Math.min(0, ...points.map(part => part.left))
  const maxX = Math.max(minX + 1, ...points.map(part => part.right))
  const projectX = (x: number) => 20 + 400 * (x - minX) / (maxX - minX)
  const block = (item: Interval, y: number, label: string, tone: PlotBlock['tone']): PlotBlock => ({
    x: projectX(item.left), y, width: projectX(item.right) - projectX(item.left), height: 30, label, tone,
  })
  const blocks = [
    ...cover.map(part => block(part, 18, '前杆遮挡', 'neutral')),
    ...rows.map(row => block(row, 66, row.item.name, row.visible < minimum ? 'warn' : 'good')),
  ]
  return {
    headline: !rows.length ? '需要至少一件后杆衣片' : blocked.length ? '后杆有款式需移位' : '后杆各款在可见限内',
    summary: '图上方是合并后的前杆遮挡带，下方为后杆衣片。坐标统一投影到后杆，衣片横向重合仅计一次；正面同高的平片作为观察近似。',
    metrics: [
      { label: '后杆待移位', value: `${blocked.length} / ${rows.length}`, detail: `可见率低于 ${fmt.format(minimum)}%` },
      { label: '最小可见率', value: worst === null ? '—' : fmt.format(worst) + '%', detail: '按各后杆衣片的可见横向宽度' },
      { label: '连续遮挡带', value: `${cover.length} 段`, detail: '重叠投影已合并' },
    ],
    findings: rows.map(row => ({
      id: row.item.id, title: row.item.name, value: fmt.format(row.visible) + '%', tone: row.visible < minimum ? 'warn' : 'good',
      detail: `重叠扣宽 ${fmt.format(row.hidden)} cm。${row.blockers.length ? '相交衣片 ' + row.blockers.join('、') : '视线清楚' }。`,
    })),
    plot: { title: '后杆平面上的可见率与投影带', unit: '%', variant: 'matrix',
      marks: rows.map(row => ({ label: row.item.name, value: row.visible, limit: minimum })),
      layout: points.length ? { width: 440, height: 114, blocks } : undefined },
  }
}
