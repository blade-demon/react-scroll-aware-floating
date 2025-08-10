# React ScrollAwareFloating 组件

这是一个智能的 React 浮动组件，能够根据页面滚动状态自动显示或隐藏。当用户滚动页面时，组件会平滑地向下隐藏；当停止滚动后，组件会从底部重新浮现。

## 🚀 功能特性

- 🎯 **智能隐藏**: 当用户滚动页面时，组件会自动向下隐藏
- ⏱️ **延迟显示**: 停止滚动后，组件会从底部浮现出来
- 📱 **响应式设计**: 支持移动端和桌面端
- 🎨 **平滑动画**: 使用 CSS 过渡效果，动画流畅自然
- 🔧 **高度可定制**: 支持自定义样式和内容
- ⌨️ **键盘导航**: 支持键盘快捷键和无障碍访问
- 🎛️ **多种位置**: 支持底部居中、底部左侧、底部右侧、顶部居中
- 🎨 **多种变体**: 支持主要、次要、成功、危险等按钮样式
- ⚡ **性能优化**: 使用节流和防抖优化滚动性能
- ♿ **无障碍支持**: 完整的 ARIA 属性和屏幕阅读器支持
- 🚀 **Portal 渲染**: 支持渲染到 body 标签，避免重排影响

## 📦 安装和使用

### 基本用法

```jsx
import ScrollAwareFloating from "./components/ScrollAwareFloating";

function App() {
  return (
    <div>
      {/* 你的页面内容 */}

      <ScrollAwareFloating>
        <button>点击我</button>
      </ScrollAwareFloating>
    </div>
  );
}
```

### 使用预制的浮动按钮样式

```jsx
import ScrollAwareFloating from "./components/ScrollAwareFloating";

function App() {
  return (
    <div>
      {/* 你的页面内容 */}

      <ScrollAwareFloating
        usePortal={true} // 使用 Portal 渲染（默认）
      >
        <button className="floating-button variant-primary size-medium">
          <svg viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
          </svg>
          联系我们
        </button>
      </ScrollAwareFloating>
    </div>
  );
}
```

## 📋 组件属性

### ScrollAwareFloating

| 属性            | 类型      | 默认值                     | 描述                                                                     |
| --------------- | --------- | -------------------------- | ------------------------------------------------------------------------ |
| children        | ReactNode | -                          | 要显示的内容                                                             |
| className       | string    | ''                         | 额外的 CSS 类名                                                          |
| hideDelay       | number    | 1000                       | 隐藏延迟时间（毫秒）                                                     |
| scrollThreshold | number    | 5                          | 滚动阈值（像素）                                                         |
| direction       | string    | 'both'                     | 响应方向：'both' \| 'down' \| 'up'                                       |
| enabled         | boolean   | true                       | 是否启用                                                                 |
| position        | string    | 'bottom-center'            | 位置：'bottom-center' \| 'bottom-left' \| 'bottom-right' \| 'top-center' |
| style           | Object    | {}                         | 自定义样式                                                               |
| role            | string    | 'complementary'            | 无障碍角色                                                               |
| aria-label      | string    | '浮动组件'                 | 无障碍标签                                                               |
| usePortal       | boolean   | true                       | 是否使用 Portal 渲染                                                     |
| containerId     | string    | 'floating-components-root' | Portal 容器 ID                                                           |

## 🚀 Portal 渲染优化

组件默认使用 Portal 渲染，将浮动组件直接挂载到 `body` 标签下，而不是在 React 组件树中。这带来以下优势：

### 性能优势

- **避免重排影响**: 浮动组件不会影响主应用布局的重排
- **减少渲染层级**: 直接挂载到 body，减少 DOM 嵌套
- **更好的 z-index 控制**: 避免被父容器的 CSS 影响
- **独立渲染**: 组件状态变化不会触发父组件重新渲染

### 使用方式

```jsx
// 使用 Portal 渲染（默认）
<ScrollAwareFloating usePortal={true}>
  <button className="floating-button">主要操作</button>
</ScrollAwareFloating>

// 不使用 Portal 渲染
<ScrollAwareFloating usePortal={false}>
  <button className="floating-button">普通渲染</button>
</ScrollAwareFloating>

// 自定义 Portal 容器 ID
<ScrollAwareFloating
  usePortal={true}
  containerId="my-custom-portal"
>
  <button className="floating-button">自定义容器</button>
</ScrollAwareFloating>
```

### Portal 容器管理

- 组件会自动创建和管理 Portal 容器
- 多个浮动组件可以共享同一个容器
- 当所有组件卸载时，容器会自动清理
- 支持自定义容器 ID

## 🎨 自定义样式

你可以通过 CSS 自定义组件的外观：

```css
.scroll-aware-floating {
  /* 自定义位置 */
  bottom: 30px;
  left: 30px;

  /* 自定义动画时间 */
  transition: transform 0.5s ease-in-out;
}

.floating-button {
  /* 自定义按钮样式 */
  background: #007bff;
  border-radius: 25px;
}

/* 不同位置的样式 */
.scroll-aware-floating.position-bottom-left {
  bottom: 20px;
  left: 20px;
}

.scroll-aware-floating.position-top-center {
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
}
```

## 🔧 高级用法

### 使用自定义 Hook

```jsx
import { useScrollAwareFloating } from "./hooks/useScrollAwareFloating";

function CustomComponent() {
  const { isVisible, isAnimating, show, hide, toggle } = useScrollAwareFloating(
    {
      hideDelay: 1500,
      scrollThreshold: 10,
      direction: "down",
      throttleMs: 16,
    }
  );

  return (
    <div className={`custom-floating ${isVisible ? "visible" : "hidden"}`}>
      <button onClick={toggle}>切换显示</button>
    </div>
  );
}
```

### 不同位置的组件

```jsx
// 底部左侧
<ScrollAwareFloating position="bottom-left">
  <button className="floating-button">左侧按钮</button>
</ScrollAwareFloating>

// 底部右侧
<ScrollAwareFloating position="bottom-right">
  <button className="floating-button">右侧按钮</button>
</ScrollAwareFloating>

// 顶部居中
<ScrollAwareFloating position="top-center">
  <button className="floating-button">顶部按钮</button>
</ScrollAwareFloating>
```

### 按钮变体和大小

```jsx
// 主要按钮
<ScrollAwareFloating>
  <button className="floating-button variant-primary size-large">
    主要操作
  </button>
</ScrollAwareFloating>

// 成功按钮
<ScrollAwareFloating>
  <button className="floating-button variant-success size-medium">
    成功操作
  </button>
</ScrollAwareFloating>

// 危险按钮
<ScrollAwareFloating>
  <button className="floating-button variant-danger size-small">
    删除
  </button>
</ScrollAwareFloating>

// 禁用状态
<ScrollAwareFloating>
  <button className="floating-button variant-secondary disabled" disabled>
    禁用按钮
  </button>
</ScrollAwareFloating>
```

### 键盘导航

```jsx
<ScrollAwareFloating>
  <button
    className="floating-button variant-primary"
    onClick={handleClick}
    onKeyDown={(e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleClick();
      }
    }}
    tabIndex={0}
    aria-label="主要操作按钮"
  >
    主要操作
  </button>
</ScrollAwareFloating>
```

## 🛠️ 工具函数

组件还提供了一些有用的工具函数：

```jsx
import {
  throttle,
  debounce,
  smoothScrollTo,
  isInViewport,
  isNearBottom,
  isNearTop,
} from "./utils/scrollUtils";

// 节流函数
const throttledFunction = throttle(myFunction, 100);

// 防抖函数
const debouncedFunction = debounce(myFunction, 300);

// 平滑滚动
smoothScrollTo(targetElement, 500);

// 检查元素是否在视口内
if (isInViewport(element)) {
  // 元素可见
}

// 检查是否接近底部
if (isNearBottom(100)) {
  // 接近页面底部
}
```

## 🎯 工作原理

1. **智能滚动检测**: 组件监听页面的滚动事件，自动检测滚动方向和距离
2. **性能优化**: 使用 `requestAnimationFrame`、节流和 `passive` 监听器优化性能
3. **状态管理**: 根据滚动状态管理组件的显示/隐藏
4. **平滑动画**: 滚动时触发隐藏动画，停止滚动后触发显示动画
5. **延迟显示机制**: 可配置的延迟时间，避免频繁切换
6. **Portal 渲染**: 默认使用 Portal 渲染到 body，避免重排影响
7. **无障碍支持**: 完整的 ARIA 属性和键盘导航支持

## 🚀 性能优化

- **Portal 渲染**: 默认渲染到 body，避免重排影响
- **节流处理**: 使用节流函数避免过多的滚动事件处理
- **防抖机制**: 延迟显示避免频繁的状态切换
- **Passive 监听器**: 使用 passive 选项提升滚动性能
- **RequestAnimationFrame**: 使用 RAF 确保动画流畅
- **内存管理**: 完善的清理机制防止内存泄漏
- **容器管理**: 智能的 Portal 容器创建和清理

## 🌐 浏览器支持

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📝 开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 代码检查
npm run lint

# 运行测试
npm test
```

## 📄 许可证

MIT
