/**
 * 滚动工具函数集合
 */

// 节流函数
export const throttle = (func, limit) => {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// 防抖函数
export const debounce = (func, wait, immediate) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      timeout = null;
      if (!immediate) func(...args);
    };
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func(...args);
  };
};

// 获取滚动方向
export const getScrollDirection = (currentScrollY, lastScrollY) => {
  if (currentScrollY > lastScrollY) return 'down';
  if (currentScrollY < lastScrollY) return 'up';
  return 'none';
};

// 获取滚动距离
export const getScrollDistance = (currentScrollY, lastScrollY) => {
  return Math.abs(currentScrollY - lastScrollY);
};

// 检查是否在视口内
export const isInViewport = (element) => {
  if (!element) return false;
  
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
};

// 检查是否接近底部
export const isNearBottom = (threshold = 100) => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const windowHeight = window.innerHeight || document.documentElement.clientHeight;
  const documentHeight = document.documentElement.scrollHeight;
  
  return scrollTop + windowHeight >= documentHeight - threshold;
};

// 检查是否接近顶部
export const isNearTop = (threshold = 100) => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  return scrollTop <= threshold;
};

// 平滑滚动到指定位置
export const smoothScrollTo = (target, duration = 300) => {
  const targetPosition = typeof target === 'number' ? target : target.offsetTop;
  const startPosition = window.pageYOffset;
  const distance = targetPosition - startPosition;
  let startTime = null;

  function animation(currentTime) {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const run = ease(timeElapsed, startPosition, distance, duration);
    window.scrollTo(0, run);
    if (timeElapsed < duration) requestAnimationFrame(animation);
  }

  function ease(t, b, c, d) {
    t /= d / 2;
    if (t < 1) return c / 2 * t * t + b;
    t--;
    return -c / 2 * (t * (t - 2) - 1) + b;
  }

  requestAnimationFrame(animation);
};

// 获取滚动容器
export const getScrollContainer = (element) => {
  if (!element) return window;
  
  let parent = element.parentElement;
  while (parent) {
    const { overflow, overflowY } = window.getComputedStyle(parent);
    if (overflow === 'auto' || overflow === 'scroll' || overflowY === 'auto' || overflowY === 'scroll') {
      return parent;
    }
    parent = parent.parentElement;
  }
  
  return window;
};

// 监听滚动容器变化
export const observeScrollContainer = (element, callback) => {
  if (!element) return null;
  
  const observer = new ResizeObserver(() => {
    const container = getScrollContainer(element);
    callback(container);
  });
  
  observer.observe(element);
  return observer;
};

// 创建优化的滚动监听器
export const createOptimizedScrollListener = (callback, options = {}) => {
  const {
    throttleMs = 16, // 约60fps
    passive = true,
    capture = false
  } = options;

  const throttledCallback = throttle(callback, throttleMs);
  
  return {
    add: (element = window) => {
      element.addEventListener('scroll', throttledCallback, { passive, capture });
    },
    remove: (element = window) => {
      element.removeEventListener('scroll', throttledCallback, { passive, capture });
    }
  };
}; 