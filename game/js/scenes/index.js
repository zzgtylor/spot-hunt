// Level catalogue: each level pairs a scene painter with its 7 mutation points.
// Coordinates are in the 640x480 logical scene; r is the click radius (>=28px
// on screen at the default panel size). Types mix colour / missing / added /
// size-or-direction / pattern-or-text, spread across all four quadrants.
import { drawStreet } from './street.js';
import { drawStation } from './station.js';
import { drawFarm } from './farm.js';
import { drawWreck } from './wreck.js';

export const LEVELS = [
  {
    id: 'street',
    name: '雨后老街',
    en: 'Rainy Old Street',
    tagline: '霓虹、灯笼与湿漉漉的石板路',
    accent: '#ff9a5c',
    par: 75,
    draw: drawStreet,
    diffs: [
      { id: 'lantern', x: 140, y: 166, r: 40, type: '颜色', label: '灯笼变了色' },
      { id: 'birds', x: 206, y: 80, r: 38, type: '消失', label: '电线上的鸟少了一只' },
      { id: 'sign', x: 328, y: 232, r: 44, type: '文字', label: '招牌换了字' },
      { id: 'flag', x: 470, y: 66, r: 38, type: '方向', label: '屋顶的旗反了向' },
      { id: 'clock', x: 560, y: 146, r: 42, type: '大小', label: '挂钟变大了' },
      { id: 'cone', x: 150, y: 418, r: 40, type: '新增', label: '多了一个路锥' },
      { id: 'bike', x: 433, y: 398, r: 42, type: '颜色', label: '自行车换了颜色' },
    ],
  },
  {
    id: 'station',
    name: '太空站',
    en: 'Orbital Station',
    tagline: '在星云与地球之间巡逻',
    accent: '#57e6c9',
    par: 90,
    draw: drawStation,
    diffs: [
      { id: 'planet', x: 108, y: 96, r: 46, type: '大小', label: '行星缩小了' },
      { id: 'drone', x: 512, y: 104, r: 42, type: '消失', label: '巡检无人机不见了' },
      { id: 'window', x: 290, y: 238, r: 38, type: '图案', label: '一扇舷窗熄了灯' },
      { id: 'label', x: 326, y: 270, r: 40, type: '文字', label: '舱体编号变了' },
      { id: 'panel', x: 522, y: 196, r: 44, type: '方向', label: '太阳能板转了向' },
      { id: 'suit', x: 150, y: 356, r: 44, type: '颜色', label: '宇航服饰条变了色' },
      { id: 'plant', x: 566, y: 398, r: 42, type: '新增', label: '温室里长出外星植物' },
    ],
  },
  {
    id: 'farm',
    name: '秋日农场',
    en: 'Autumn Farm',
    tagline: '金色麦田、红谷仓与南瓜',
    accent: '#f2c14e',
    par: 90,
    draw: drawFarm,
    diffs: [
      { id: 'kite', x: 352, y: 86, r: 42, type: '新增', label: '天上多了只风筝' },
      { id: 'windmill', x: 540, y: 150, r: 46, type: '方向', label: '风车叶片转了角度' },
      { id: 'sign', x: 334, y: 193, r: 42, type: '文字', label: '谷仓牌匾换了字' },
      { id: 'blanket', x: 228, y: 349, r: 42, type: '图案', label: '栅栏上的毯子换了花纹' },
      { id: 'scarecrow', x: 452, y: 342, r: 44, type: '图案', label: '稻草人的衬衫变了样' },
      { id: 'tractor', x: 150, y: 386, r: 46, type: '颜色', label: '拖拉机换了颜色' },
      { id: 'hay', x: 316, y: 420, r: 42, type: '大小', label: '干草垛变大了' },
    ],
  },
  {
    id: 'wreck',
    name: '深海沉船',
    en: 'Sunken Wreck',
    tagline: '宝藏、章鱼与百年沉船',
    accent: '#7fd4f2',
    par: 105,
    draw: drawWreck,
    diffs: [
      { id: 'turtle', x: 128, y: 132, r: 46, type: '大小', label: '海龟变大了' },
      { id: 'lantern', x: 262, y: 89, r: 40, type: '消失', label: '桅杆上的灯不见了' },
      { id: 'jellyfish', x: 478, y: 118, r: 44, type: '新增', label: '多了一只水母' },
      { id: 'hull', x: 322, y: 382, r: 44, type: '文字', label: '船身编号变了' },
      { id: 'compass', x: 556, y: 330, r: 42, type: '方向', label: '罗盘指针转了向' },
      { id: 'starfish', x: 104, y: 452, r: 40, type: '消失', label: '海星不见了' },
      { id: 'octopus', x: 512, y: 406, r: 46, type: '颜色', label: '章鱼变了色' },
    ],
  },
];
