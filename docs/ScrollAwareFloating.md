# ScrollAwareFloating 组件使用指南

## 概述

`ScrollAwareFloating` 是一个智能的 React 浮动组件，能够根据页面滚动状态自动显示或隐藏。当用户滚动页面时，组件会平滑地向下隐藏；当停止滚动后，组件会从底部重新浮现。

## 功能特性

- 🎯 **智能滚动检测**: 自动检测页面滚动方向和状态
- ⏱️ **延迟显示**: 停止滚动后自动显示
- 🎨 **平滑动画**: 使用 CSS 过渡效果，动画流畅自然
- 📱 **响应式设计**: 完美适配移动端和桌面端
- 🔧 **高度可定制**: 支持自定义样式和内容
- ⚡ **性能优化**: 使用 `requestAnimationFrame` 优化滚动性能
- 🚀 **Portal 渲染**: 支持渲染到 body 标签，避免重排影响
- ♿ **无障碍支持**: 完整的 ARIA 属性和键盘导航支持

## 安装

组件已包含在项目中，无需额外安装依赖。

## 基本用法

### 1. 直接使用 ScrollAwareFloating

```jsx
import ScrollAwareFloating from './components/ScrollAwareFloating';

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

### 2. 使用预制的浮动按钮样式

```jsx
import ScrollAwareFloating from './components/ScrollAwareFloating';

function App() {
  const handleClick = () => {
    alert('按钮被点击了！');
  };

  return (
    <div>
      {/* 你的页面内容 */}
      
      <ScrollAwareFloating>
        <button 
          className="floating-button variant-primary size-medium"
          onClick={handleClick}
        >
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

## 组件属性

### ScrollAwareFloating

| 属性 | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| children | ReactNode | - | 要显示的内容 |
| className | string | '' | 额外的 CSS 类名 |
| hideDelay | number | 1000 | 隐藏延迟时间（毫秒） |
| scrollThreshold | number | 5 | 滚动阈值（像素） |
| direction | string | 'both' | 响应方向：'both' \| 'down' \| 'up' |
| enabled | boolean | true | 是否启用 |
| position | string | 'bottom-center' | 位置：'bottom-center' \| 'bottom-left' \| 'bottom-right' \| 'top-center' |
| style | Object | {} | 自定义样式 |
| role | string | 'complementary' | 无障碍角色 |
| aria-label | string | '浮动组件' | 无障碍标签 |
| usePortal | boolean | true | 是否使用 Portal 渲染 |
| containerId | string | 'floating-components-root' | Portal 容器 ID |
| ...props | any | - | 其他 HTML div 属性 |

## 自定义样式

### 1. 修改位置和动画

```css
/* 自定义 ScrollAwareFloating 样式 */
.scroll-aware-floating {
  /* 修改位置 */
  bottom: 30px;
  left: 30px;
  right: auto;
  transform: none;
  
  /* 自定义动画时间 */
  transition: transform 0.5s ease-in-out, opacity 0.5s ease-in-out;
}

/* 自定义浮动按钮样式 */
.floating-button {
  background: #007bff;
  border-radius: 25px;
  padding: 15px 30px;
  font-size: 16px;
  font-weight: 600;
  box-shadow: 0 8px 25px rgba(0, 123, 255, 0.3);
}

.floating-button:hover {
  background: #0056b3;
  transform: translateY(-2px);
  box-shadow: 0 12px 35px rgba(0, 123, 255, 0.4);
}
```

### 2. 不同位置的样式

```css
/* 底部左侧 */
.scroll-aware-floating.position-bottom-left {
  bottom: 20px;
  left: 20px;
}

/* 底部右侧 */
.scroll-aware-floating.position-bottom-right {
  bottom: 20px;
  right: 20px;
}

/* 顶部居中 */
.scroll-aware-floating.position-top-center {
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
}
```

### 3. 按钮变体样式

```css
/* 主要按钮 */
.floating-button.variant-primary {
  background: linear-gradient(135deg, #007bff, #0056b3);
}

/* 成功按钮 */
.floating-button.variant-success {
  background: linear-gradient(135deg, #28a745, #1e7e34);
}

/* 危险按钮 */
.floating-button.variant-danger {
  background: linear-gradient(135deg, #dc3545, #c82333);
}

/* 次要按钮 */
.floating-button.variant-secondary {
  background: linear-gradient(135deg, #6c757d, #545b62);
}
```

## 高级用法

### 1. 使用自定义Hook

```jsx
import { useScrollAwareFloating } from './hooks/useScrollAwareFloating';

function CustomComponent() {
  const { isVisible, isAnimating, show, hide, toggle } = useScrollAwareFloating({
    hideDelay: 1500,
    scrollThreshold: 10,
    direction: 'down'
  });

  return (
    <div className={`custom-floating ${isVisible ? 'visible' : 'hidden'}`}>
      <button onClick={toggle}>切换显示</button>
    </div>
  );
}
```

### 2. Portal 渲染

```jsx
// 使用 Portal 渲染（默认）
<ScrollAwareFloating usePortal={true}>
  <button className="floating-button">主要操作</button>
</ScrollAwareFloating>

// 不使用 Portal 渲染
<ScrollAwareFloating usePortal={false}>
  <button className="floating-button">普通渲染</button>
</ScrollAwareFloating>
```

### 3. 键盘导航支持

```jsx
<ScrollAwareFloating>
  <button 
    className="floating-button"
    onClick={handleMainAction}
    onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleMainAction();
      }
    }}
    tabIndex={0}
    aria-label="主要操作按钮"
  >
    主要操作
  </button>
</ScrollAwareFloating>
```

## 实际应用示例

### 1. 联系按钮

```jsx
<ScrollAwareFloating position="bottom-right">
  <button 
    className="floating-button variant-primary size-large"
    onClick={() => window.open('mailto:contact@example.com')}
    aria-label="联系我们"
  >
    <svg viewBox="0 0 24 24" width="24" height="24">
      <path fill="currentColor" d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
    </svg>
    联系我们
  </button>
</ScrollAwareFloating>
```

### 2. 返回顶部按钮

```jsx
<ScrollAwareFloating 
  position="bottom-right"
  style={{ bottom: '80px' }}
>
  <button 
    className="floating-button variant-secondary"
    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    aria-label="返回顶部"
  >
    <svg viewBox="0 0 24 24" width="20" height="20">
      <path fill="currentColor" d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"/>
    </svg>
  </button>
</ScrollAwareFloating>
```

### 3. 分享按钮

```jsx
<ScrollAwareFloating position="bottom-left">
  <button 
    className="floating-button variant-success"
    onClick={() => {
      if (navigator.share) {
        navigator.share({
          title: '分享这个页面',
          url: window.location.href
        });
      } else {
        // 降级处理
        navigator.clipboard.writeText(window.location.href);
        alert('链接已复制到剪贴板！');
      }
    }}
    aria-label="分享页面"
  >
    <svg viewBox="0 0 24 24" width="20" height="20">
      <path fill="currentColor" d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z"/>
    </svg>
    分享
  </button>
</ScrollAwareFloating>
```

## 性能优化建议

1. **使用 Portal 渲染**: 默认启用 Portal 渲染，避免重排影响
2. **合理设置滚动阈值**: 根据实际需求调整 `scrollThreshold`
3. **优化隐藏延迟**: 根据用户体验调整 `hideDelay`
4. **使用节流**: 组件内部已使用节流优化滚动事件处理

## 浏览器兼容性

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 注意事项

1. 确保父容器有足够的高度以触发滚动
2. 在移动端测试触摸滚动效果
3. 考虑无障碍访问需求，添加适当的 ARIA 属性
4. 使用 Portal 渲染时注意 z-index 层级管理 