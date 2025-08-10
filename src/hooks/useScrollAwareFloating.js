import { useState, useEffect, useRef, useCallback } from "react";
import {
  throttle,
  getScrollDirection,
  getScrollDistance,
} from "../utils/scrollUtils";

/**
 * 自定义Hook：处理滚动感知的浮动组件逻辑
 * @param {Object} options 配置选项
 * @param {number} options.hideDelay 隐藏延迟时间（毫秒），默认1000
 * @param {number} options.scrollThreshold 滚动阈值（像素），默认5
 * @param {string} options.direction 响应方向：'both' | 'down' | 'up'，默认'both'
 * @param {boolean} options.enabled 是否启用，默认true
 * @param {number} options.throttleMs 节流时间（毫秒），默认16
 * @param {Element} options.scrollContainer 滚动容器，默认window
 * @returns {Object} 返回状态和控制函数
 */
export const useScrollAwareFloating = ({
  hideDelay = 1000,
  scrollThreshold = 5,
  direction = "both",
  enabled = true,
  throttleMs = 16,
  scrollContainer = window,
} = {}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const scrollTimeoutRef = useRef(null);
  const lastScrollY = useRef(0);
  const tickingRef = useRef(false);

  const handleScroll = useCallback(() => {
    if (!enabled || tickingRef.current) return;

    tickingRef.current = true;

    requestAnimationFrame(() => {
      const currentScrollY =
        scrollContainer === window ? window.scrollY : scrollContainer.scrollTop;

      const scrollDelta = getScrollDistance(
        currentScrollY,
        lastScrollY.current
      );

      // 检查是否超过滚动阈值
      if (scrollDelta < scrollThreshold) {
        tickingRef.current = false;
        return;
      }

      // 检测滚动方向
      const scrollDirection = getScrollDirection(
        currentScrollY,
        lastScrollY.current
      );

      // 根据配置的方向决定是否响应
      const shouldRespond =
        direction === "both" ||
        (direction === "down" && scrollDirection === "down") ||
        (direction === "up" && scrollDirection === "up");

      if (shouldRespond) {
        if (isVisible) {
          setIsVisible(false);
          setIsAnimating(true);
        }

        // 清除之前的定时器
        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current);
        }

        // 设置新的定时器
        scrollTimeoutRef.current = setTimeout(() => {
          if (!isVisible) {
            setIsVisible(true);
            setIsAnimating(true);

            // 动画结束后重置状态
            setTimeout(() => {
              setIsAnimating(false);
            }, 300);
          }
        }, hideDelay);
      }

      lastScrollY.current = currentScrollY;
      tickingRef.current = false;
    });
  }, [
    enabled,
    hideDelay,
    scrollThreshold,
    direction,
    isVisible,
    scrollContainer,
  ]);

  // 使用节流优化滚动处理
  const throttledHandleScroll = useCallback(
    throttle(handleScroll, throttleMs),
    [handleScroll, throttleMs]
  );

  useEffect(() => {
    if (!enabled) return;

    // 添加滚动监听器
    scrollContainer.addEventListener("scroll", throttledHandleScroll, {
      passive: true,
    });

    // 清理函数
    return () => {
      scrollContainer.removeEventListener("scroll", throttledHandleScroll);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [throttledHandleScroll, enabled, scrollContainer]);

  // 手动控制函数
  const show = useCallback(() => {
    setIsVisible(true);
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 300);
  }, []);

  const hide = useCallback(() => {
    setIsVisible(false);
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 300);
  }, []);

  const toggle = useCallback(() => {
    if (isVisible) {
      hide();
    } else {
      show();
    }
  }, [isVisible, show, hide]);

  // 重置滚动状态
  const reset = useCallback(() => {
    if (scrollContainer === window) {
      lastScrollY.current = window.scrollY;
    } else {
      lastScrollY.current = scrollContainer.scrollTop;
    }
  }, [scrollContainer]);

  return {
    isVisible,
    isAnimating,
    show,
    hide,
    toggle,
    reset,
  };
};
