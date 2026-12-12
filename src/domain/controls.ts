import type { Field, Scenario } from '../core/types'

export const controls: Field[] = [
  {
    "key": "observer",
    "label": "站位横坐标",
    "unit": "cm",
    "min": -300,
    "max": 300,
    "step": 1,
    "type": "number"
  },
  {
    "key": "distance",
    "label": "至前杆距离",
    "unit": "cm",
    "min": 20,
    "max": 800,
    "step": 1,
    "type": "number"
  },
  {
    "key": "separation",
    "label": "两杆间距",
    "unit": "cm",
    "min": 1,
    "max": 200,
    "step": 1,
    "type": "number"
  },
  {
    "key": "minimum",
    "label": "后杆可见下限",
    "unit": "%",
    "min": 0,
    "max": 100,
    "step": 1,
    "type": "number"
  }
]

export const scenarios: Scenario[] = [
  {
    "name": "正窗宽位",
    "description": "从中间后退三米观察。",
    "values": {
      "observer": 0,
      "distance": 300,
      "separation": 40,
      "minimum": 40
    }
  },
  {
    "name": "左窗侧入",
    "description": "近距离从左侧沿街看入。",
    "values": {
      "observer": -110,
      "distance": 125,
      "separation": 60,
      "minimum": 70
    }
  },
  {
    "name": "对角近窗",
    "description": "从右侧复核配饰名牌。",
    "values": {
      "observer": 110,
      "distance": 110,
      "separation": 35,
      "minimum": 75
    }
  }
]
