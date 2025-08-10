import React, { useState } from 'react';
import ScrollAwareFloating from '../src/components/ScrollAwareFloating';

const AdvancedExample = () => {
  const [showControls, setShowControls] = useState(true);
  const [hideDelay, setHideDelay] = useState(1000);
  const [scrollThreshold, setScrollThreshold] = useState(5);
  const [direction, setDirection] = useState('both');

  return (
    <div style={{ minHeight: '200vh', padding: '20px' }}>
      <h1>ScrollAwareFloating 高级功能示例</h1>
      
      <section style={{ marginBottom: '50px' }}>
        <h2>配置面板</h2>
        <div style={{ 
          background: '#f8f9fa', 
          padding: '20px', 
          borderRadius: '8px',
          marginBottom: '20px'
        }}>
          <button 
            onClick={() => setShowControls(!showControls)}
            style={{ marginBottom: '15px' }}
          >
            {showControls ? '隐藏' : '显示'} 配置面板
          </button>
          
          {showControls && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
              <div>
                <label>隐藏延迟 (ms): {hideDelay}</label>
                <input 
                  type="range" 
                  min="500" 
                  max="3000" 
                  step="100"
                  value={hideDelay}
                  onChange={(e) => setHideDelay(Number(e.target.value))}
                  style={{ width: '100%' }}
                />
              </div>
              
              <div>
                <label>滚动阈值 (px): {scrollThreshold}</label>
                <input 
                  type="range" 
                  min="1" 
                  max="20" 
                  step="1"
                  value={scrollThreshold}
                  onChange={(e) => setScrollThreshold(Number(e.target.value))}
                  style={{ width: '100%' }}
                />
              </div>
              
              <div>
                <label>响应方向:</label>
                <select 
                  value={direction} 
                  onChange={(e) => setDirection(e.target.value)}
                  style={{ width: '100%', padding: '5px' }}
                >
                  <option value="both">双向</option>
                  <option value="down">仅向下</option>
                  <option value="up">仅向上</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </section>

      <section style={{ marginBottom: '50px' }}>
        <h2>不同位置的浮动组件</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          <div style={{ padding: '20px', background: '#e9ecef', borderRadius: '8px' }}>
            <h3>底部居中 (默认)</h3>
            <p>使用默认配置的浮动按钮</p>
          </div>
          
          <div style={{ padding: '20px', background: '#e9ecef', borderRadius: '8px' }}>
            <h3>底部左侧</h3>
            <p>位置设置为 bottom-left</p>
          </div>
          
          <div style={{ padding: '20px', background: '#e9ecef', borderRadius: '8px' }}>
            <h3>底部右侧</h3>
            <p>位置设置为 bottom-right</p>
          </div>
          
          <div style={{ padding: '20px', background: '#e9ecef', borderRadius: '8px' }}>
            <h3>顶部居中</h3>
            <p>位置设置为 top-center</p>
          </div>
        </div>
      </section>

      <section style={{ marginBottom: '50px' }}>
        <h2>按钮变体和大小</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
          <div style={{ padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
            <h3>主要按钮</h3>
            <p>variant="primary", size="medium"</p>
          </div>
          
          <div style={{ padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
            <h3>成功按钮</h3>
            <p>variant="success", size="large"</p>
          </div>
          
          <div style={{ padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
            <h3>危险按钮</h3>
            <p>variant="danger", size="small"</p>
          </div>
          
          <div style={{ padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
            <h3>次要按钮</h3>
            <p>variant="secondary", 禁用状态</p>
          </div>
        </div>
      </section>

      <section style={{ marginBottom: '50px' }}>
        <h2>键盘快捷键支持</h2>
        <p>尝试使用以下快捷键：</p>
        <ul>
          <li><strong>Ctrl+Shift+F</strong> - 触发主要浮动按钮</li>
          <li><strong>Ctrl+Shift+S</strong> - 触发成功按钮</li>
          <li><strong>Ctrl+Shift+D</strong> - 触发危险按钮</li>
        </ul>
      </section>

      <section style={{ marginBottom: '50px' }}>
        <h2>更多内容</h2>
        <p>继续向下滚动查看更多内容...</p>
        <div style={{ height: '300px', background: 'linear-gradient(45deg, #f0f0f0, #e0e0e0)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p>这是更多的页面内容</p>
        </div>
      </section>

      {/* 底部居中的主要按钮 */}
      <ScrollAwareFloating 
        hideDelay={hideDelay}
        scrollThreshold={scrollThreshold}
        direction={direction}
        position="bottom-center"
        aria-label="主要操作按钮"
      >
        <button 
          className="floating-button variant-primary size-medium"
          onClick={() => alert('主要按钮被点击！\n\n当前配置：\n- 隐藏延迟：' + hideDelay + 'ms\n- 滚动阈值：' + scrollThreshold + 'px\n- 响应方向：' + direction)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              alert('主要按钮被点击！');
            }
          }}
          tabIndex={0}
        >
          <svg viewBox="0 0 24 24" style={{ width: '18px', height: '18px' }}>
            <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
          </svg>
          主要操作
        </button>
      </ScrollAwareFloating>

      {/* 底部左侧的成功按钮 */}
      <ScrollAwareFloating 
        hideDelay={hideDelay}
        scrollThreshold={scrollThreshold}
        direction={direction}
        position="bottom-left"
        aria-label="成功操作按钮"
      >
        <button 
          className="floating-button variant-success size-large"
          onClick={() => alert('成功按钮被点击！')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              alert('成功按钮被点击！');
            }
          }}
          tabIndex={0}
        >
          <svg viewBox="0 0 24 24" style={{ width: '20px', height: '20px' }}>
            <path fill="currentColor" d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
          </svg>
          成功
        </button>
      </ScrollAwareFloating>

      {/* 底部右侧的危险按钮 */}
      <ScrollAwareFloating 
        hideDelay={hideDelay}
        scrollThreshold={scrollThreshold}
        direction={direction}
        position="bottom-right"
        aria-label="危险操作按钮"
      >
        <button 
          className="floating-button variant-danger size-small"
          onClick={() => alert('危险按钮被点击！')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              alert('危险按钮被点击！');
            }
          }}
          tabIndex={0}
        >
          <svg viewBox="0 0 24 24" style={{ width: '16px', height: '16px' }}>
            <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
          </svg>
          删除
        </button>
      </ScrollAwareFloating>

      {/* 顶部居中的次要按钮（禁用状态） */}
      <ScrollAwareFloating 
        hideDelay={hideDelay}
        scrollThreshold={scrollThreshold}
        direction={direction}
        position="top-center"
        aria-label="禁用的次要按钮"
      >
        <button 
          className="floating-button variant-secondary size-medium disabled"
          onClick={() => alert('这个按钮是禁用的')}
          disabled={true}
          tabIndex={-1}
        >
          <svg viewBox="0 0 24 24" style={{ width: '18px', height: '18px' }}>
            <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
          </svg>
          禁用按钮
        </button>
      </ScrollAwareFloating>

      {/* 自定义浮动组件 */}
      <ScrollAwareFloating 
        position="bottom-center"
        style={{ bottom: '120px' }}
        hideDelay={hideDelay}
        scrollThreshold={scrollThreshold}
        direction={direction}
        aria-label="自定义浮动组件"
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
        onClick={() => alert('自定义组件被点击！')}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            alert('自定义组件被点击！');
          }
        }}
      >
        🎉 自定义样式
      </div>
      </ScrollAwareFloating>
    </div>
  );
};

export default AdvancedExample; 