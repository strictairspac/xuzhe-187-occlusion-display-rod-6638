import type { Field, Item } from '../core/types'

export const fields: Field[] = [
  {
    "key": "rail",
    "label": "挂杆",
    "type": "select",
    "options": [
      "前杆",
      "后杆"
    ]
  },
  {
    "key": "center",
    "label": "衣片中心",
    "unit": "cm",
    "min": -300,
    "max": 300,
    "step": 0.1,
    "type": "number"
  },
  {
    "key": "width",
    "label": "样片肩宽",
    "unit": "cm",
    "min": 1,
    "max": 150,
    "step": 0.1,
    "type": "number"
  }
]

export const seedRecords: Item[] = [
  {
    "id": "187-1",
    "name": "前杆短外搭",
    "group": "窗样 A",
    "note": "薄夹可向左移动。",
    "values": {
      "rail": "前杆",
      "center": -75,
      "width": 32
    }
  },
  {
    "id": "187-2",
    "name": "前杆半裙纸样",
    "group": "窗样 A",
    "note": "与短外搭留 38 cm。",
    "values": {
      "rail": "前杆",
      "center": -4,
      "width": 25
    }
  },
  {
    "id": "187-3",
    "name": "前杆白领片",
    "group": "窗样 B",
    "note": "右杆头可移动。",
    "values": {
      "rail": "前杆",
      "center": 65,
      "width": 28
    }
  },
  {
    "id": "187-4",
    "name": "后杆梅褶样",
    "group": "窗样 A",
    "note": "关注侧窗来客。",
    "values": {
      "rail": "后杆",
      "center": -58,
      "width": 40
    }
  },
  {
    "id": "187-5",
    "name": "后杆蓝棉样",
    "group": "窗样 B",
    "note": "名牌别在左侧。",
    "values": {
      "rail": "后杆",
      "center": 26,
      "width": 36
    }
  },
  {
    "id": "187-6",
    "name": "后杆秋长衫",
    "group": "窗样 B",
    "note": "优先保留正面轮廓。",
    "values": {
      "rail": "后杆",
      "center": 92,
      "width": 48
    }
  }
]
