import { useEffect, useState, useRef } from 'react';

/**
 * 管理浮动组件Portal容器的Hook
 * @param {string} containerId 容器ID
 * @param {boolean} enabled 是否启用Portal
 * @returns {Object} 返回容器引用和管理函数
 */
export const useFloatingPortal = (containerId = 'floating-components-root', enabled = true) => {
  const [container, setContainer] = useState(null);
  const refCount = useRef(0);

  useEffect(() => {
    if (!enabled) {
      setContainer(null);
      return;
    }

    let portalContainer = document.getElementById(containerId);
    
    if (!portalContainer) {
      portalContainer = document.createElement('div');
      portalContainer.id = containerId;
      portalContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 9999;
        font-family: inherit;
      `;
      
      // 添加一些有用的属性
      portalContainer.setAttribute('data-floating-portal', 'true');
      portalContainer.setAttribute('aria-hidden', 'true');
      
      document.body.appendChild(portalContainer);
    }

    refCount.current += 1;
    setContainer(portalContainer);

    return () => {
      refCount.current -= 1;
      
      // 如果没有组件在使用这个容器了，则删除它
      if (refCount.current <= 0 && portalContainer && portalContainer.parentNode) {
        portalContainer.parentNode.removeChild(portalContainer);
        setContainer(null);
      }
    };
  }, [containerId, enabled]);

  // 获取容器引用
  const getContainer = () => container;

  // 检查容器是否存在
  const hasContainer = () => !!container;

  // 手动创建容器
  const createContainer = () => {
    if (container) return container;

    const newContainer = document.createElement('div');
    newContainer.id = containerId;
    newContainer.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 9999;
      font-family: inherit;
    `;
    
    newContainer.setAttribute('data-floating-portal', 'true');
    newContainer.setAttribute('aria-hidden', 'true');
    
    document.body.appendChild(newContainer);
    setContainer(newContainer);
    return newContainer;
  };

  // 手动删除容器
  const removeContainer = () => {
    if (container && container.parentNode) {
      container.parentNode.removeChild(container);
      setContainer(null);
      refCount.current = 0;
    }
  };

  return {
    container,
    getContainer,
    hasContainer,
    createContainer,
    removeContainer,
    refCount: refCount.current
  };
}; 