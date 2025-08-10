import React, { useState } from 'react';
import ScrollAwareFloating from '../src/components/ScrollAwareFloating';

const PortalExample = () => {
  const [usePortal, setUsePortal] = useState(true);
  const [showComparison, setShowComparison] = useState(false);

  return (
    <div style={{ minHeight: '200vh', padding: '20px' }}>
      <h1>Portal 渲染优化示例</h1>
      
      <section style={{ marginBottom: '50px' }}>
        <h2>Portal vs 普通渲染对比</h2>
        <p>
           Portal 渲染将组件直接挂载到 body 标签下，而不是在 React 组件树中。
           这样可以避免重排影响，提升性能。
        </p>
        
        <div style={{ 
          background: '#f8f9fa', 
          padding: '20px', 
          borderRadius: '8px',
          marginBottom: '20px'
        }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
            <input 
              type="checkbox" 
              checked={usePortal}
              onChange={(e) => setUsePortal(e.target.checked)}
            />
            使用 Portal 渲染
          </label>
          
          <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <input 
              type="checkbox" 
              checked={showComparison}
              onChange={(e) => setShowComparison(e.target.checked)}
            />
            显示对比组件
          </label>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          <div style={{ padding: '20px', background: '#e9ecef', borderRadius: '8px' }}>
            <h3>Portal 渲染的优势</h3>
            <ul>
              <li>🎯 避免重排影响</li>
              <li>⚡ 减少渲染层级</li>
              <li>🎨 更好的 z-index 控制</li>
              <li>🔄 独立渲染，不影响父组件</li>
              <li>📱 更好的移动端性能</li>
            </ul>
          </div>
          
          <div style={{ padding: '20px', background: '#e9ecef', borderRadius: '8px' }}>
            <h3>性能对比</h3>
            <div style={{ fontSize: '14px' }}>
              <p><strong>Portal 渲染:</strong></p>
              <ul>
                <li>DOM 层级: body > #floating-components-root > 组件</li>
                <li>重排影响: 无</li>
                <li>渲染性能: 高</li>
              </ul>
              
              <p><strong>普通渲染:</strong></p>
              <ul>
                <li>DOM 层级: body > #root > 多层嵌套 > 组件</li>
                <li>重排影响: 可能影响父组件</li>
                <li>渲染性能: 中等</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section style={{ marginBottom: '50px' }}>
        <h2>Portal 容器管理</h2>
        <p>
          组件会自动创建和管理 Portal 容器。多个浮动组件可以共享同一个容器，
          当所有组件卸载时，容器会自动清理。
        </p>
        
        <div style={{ 
          background: '#fff3cd', 
          padding: '15px', 
          borderRadius: '8px',
          border: '1px solid #ffeaa7'
        }}>
          <strong>💡 提示:</strong> 打开浏览器开发者工具，查看 DOM 结构。
          使用 Portal 时，浮动组件会出现在 body 下的 #floating-components-root 容器中。
        </div>
      </section>

      <section style={{ marginBottom: '50px' }}>
        <h2>更多内容</h2>
        <p>继续向下滚动查看更多内容...</p>
        <div style={{ height: '300px', background: 'linear-gradient(45deg, #f0f0f0, #e0e0e0)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p>这是更多的页面内容</p>
        </div>
      </section>

      {/* 使用 Portal 的浮动按钮 */}
      <ScrollAwareFloating 
        usePortal={usePortal}
        containerId="floating-components-root"
        aria-label="Portal 测试按钮"
      >
        <button 
          className="floating-button variant-primary size-medium"
          onClick={() => alert(`当前使用 ${usePortal ? 'Portal' : '普通'} 渲染！`)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              alert(`当前使用 ${usePortal ? 'Portal' : '普通'} 渲染！`);
            }
          }}
          tabIndex={0}
        >
          <svg viewBox="0 0 24 24" style={{ width: '18px', height: '18px' }}>
            <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
          </svg>
          {usePortal ? 'Portal 渲染' : '普通渲染'}
        </button>
      </ScrollAwareFloating>

      {/* 对比组件 - 不使用 Portal */}
      {showComparison && (
        <ScrollAwareFloating 
          usePortal={false}
          position="bottom-left"
          aria-label="普通渲染按钮"
        >
          <button 
            className="floating-button variant-secondary size-medium"
            onClick={() => alert('这是普通渲染的按钮！')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                alert('这是普通渲染的按钮！');
              }
            }}
            tabIndex={0}
          >
            <svg viewBox="0 0 24 24" style={{ width: '18px', height: '18px' }}>
              <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
            普通渲染
          </button>
        </ScrollAwareFloating>
      )}

      {/* 多个 Portal 组件示例 */}
      <ScrollAwareFloating 
        position="bottom-right"
        usePortal={usePortal}
        containerId="floating-components-root"
        aria-label="自定义 Portal 组件"
      >
        <div style={{ 
          background: 'linear-gradient(135deg, #667eea, #764ba2)', 
          color: 'white', 
          padding: '12px 20px', 
          borderRadius: '25px', 
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
          fontSize: '14px',
          fontWeight: '500',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}
        onClick={() => alert('自定义 Portal 组件被点击！')}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            alert('自定义 Portal 组件被点击！');
          }
        }}
      >
        🚀 Portal 组件
      </div>
      </ScrollAwareFloating>

      {/* 顶部 Portal 组件 */}
      <ScrollAwareFloating 
        position="top-center"
        usePortal={usePortal}
        containerId="floating-components-root"
        aria-label="顶部 Portal 组件"
      >
        <div style={{ 
          background: 'linear-gradient(135deg, #28a745, #1e7e34)', 
          color: 'white', 
          padding: '10px 16px', 
          borderRadius: '20px', 
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(40, 167, 69, 0.3)',
          fontSize: '13px',
          fontWeight: '500'
        }}
        onClick={() => alert('顶部 Portal 组件被点击！')}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            alert('顶部 Portal 组件被点击！');
          }
        }}
      >
        📍 顶部组件
      </div>
      </ScrollAwareFloating>
    </div>
  );
};

export default PortalExample; 