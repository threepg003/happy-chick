# 学习记录

> **快乐小鸡** — 小猪佩奇风格蛋孵化游戏，键盘/点击下蛋 → 蛋裂缝 → 孵小鸡

---

## 2026-06-16：快乐小鸡 v1 → v2（蛋满屏随机下落）

### 学到的技能

| 技能 | 说明 |
|------|------|
| **React 19 + Vite 6 + TypeScript 5** | 现代前端三件套，零后端纯前端游戏 |
| **Tailwind CSS v4** | 仅用 `@import "tailwindcss"` 一行启用，纯 CSS 绘制角色 |
| **纯 CSS 角色绘制** | 母鸡/小鸡/蛋/小鸟全部用 div + border-radius + box-shadow + radial-gradient 绘制，零图片 |
| **碰撞检测** | 蛋/小鸡位置叠加时自动寻找附近空白位置，避免重叠 |
| **Web Audio API** | 用 oscillator + gain 生成程序化音效（下蛋 pop、叽叽 chirp、孵化 hatch），零音频文件 |
| **SVG 路径动画** | 蛋裂缝用 SVG path + stroke-dasharray/stroke-dashoffset 实现绘制动效 |
| **CSS 关键帧动画组合** | 蛋下落（egg-fall）+ 晃动（egg-wobble）+ 颤抖（egg-shake）多动画叠加 |
| **useRef 管理定时器** | 用 ref 收集所有 setTimeout，重置时统一清理，避免内存泄漏 |

### 工具链 / 开发流程

```
Vite dev → 本地测试 → git commit → Vite build → 部署
```

### 关键知识点

1. **蛋的生命周期状态机**：`fresh → cracking → hatched`，每个阶段对应不同 CSS 类名和 UI
2. **碰撞避免算法**：随机撒点时检测与已有物体的曼哈顿距离（`COLLISION_RADIUS_X/Y`），低于阈值则重新采样，最多 30 次尝试
3. **坐标系统**：元素使用 `left/top + 百分比` 绝对定位，鼠标点击时通过 `getBoundingClientRect` 换算百分比坐标
4. **程序化音效三要素**：频率曲线（frequency ramp）、波形类型（sine/triangle）、增益衰减（gain envelope）
5. **useRef 同步技巧**：`eggsRef.current = eggs` 保持 ref 同步，让回调函数能读取最新状态

### 遇到的问题 & 解决

| 问题 | 原因 | 解决 |
|------|------|------|
| 蛋落在地面时相互重叠 | 没有碰撞检测，随机坐标可能撞车 | 实现 `findNonOverlappingPosition`，30 次随机采样 + 曼哈顿距离评分 |
| 点击已孵小鸡后，新蛋离小鸡太远 | 简单随机落点偏离点击位置 | 实现 `findNonOverlappingPositionNear`，在点击位置 ±5% 半径内搜索 |
| 满 100 个蛋后新蛋无法放置 | 碰撞检测返回 null 导致代码不落蛋 | 改为 `slice(-(MAX_ITEMS - 1))` 淘汰最旧蛋，再用严格版搜索，满时跳过 |

### 功能清单

- [x] 纯 CSS 绘制粉色 Peppa 风母鸡（身体/头/眼睛/鸡冠/肉垂/翅膀/尾巴/腿）
- [x] 纯 CSS 绘制蛋（斑点/高光/裂缝 SVG 动画）
- [x] 纯 CSS 绘制小鸡（蛋壳碎片 + 黄色身体 + 翅膀 + 脚）
- [x] 天空装饰：☀️ 旋转 + ☁️ 飘动 + 小鸟飞翔
- [x] 键盘任意键 → 母鸡下蛋动画 + 特效
- [x] 蛋从空中坠落 → 晃动 → 裂缝 → 孵化
- [x] 点击已孵小鸡 → 在该小鸡附近繁殖新蛋
- [x] 点击地面空白处 → 在点击位置落蛋
- [x] 程序化音效（下蛋 pop / 叽叽 chirp）
- [x] 蛋满 100 自动淘汰最旧
- [x] 重置按钮清空所有蛋
- [x] 母鸡眨眼 / 下蛋蹲下 + 翅膀扇动动画

---

## 待学习 / 后续计划

- [ ] 小鸡数量统计/打标记，让用户区分每只小鸡
- [ ] 蛋/小鸡点击计分/成就系统
- [ ] 夜间模式 / 环境变化（雨天/下雪）
- [ ] 小鸡长大后变成新母鸡，形成世代循环
- [ ] 可拖拽小鸡位置
