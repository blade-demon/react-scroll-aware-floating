import { useScrollAwareFloating } from "../hooks/useScrollAwareFloating";
import { useFloatingPortal } from "../hooks/useFloatingPortal";
import { createPortal } from "react-dom";
import "./ScrollAwareFloating.css";

/**
 * 滚动感知的浮动组件
 * @param {Object} props 组件属性
 * @param {ReactNode} props.children 子组件
 * @param {string} props.className 额外的CSS类名
 * @param {number} props.hideDelay 隐藏延迟时间（毫秒），默认1000
 * @param {number} props.scrollThreshold 滚动阈值（像素），默认5
 * @param {string} props.direction 响应方向：'both' | 'down' | 'up'，默认'both'
 * @param {boolean} props.enabled 是否启用，默认true
 * @param {string} props.position 位置：'bottom-center' | 'bottom-left' | 'bottom-right' | 'top-center'，默认'bottom-center'
 * @param {Object} props.style 自定义样式
 * @param {string} props.role 无障碍角色，默认'complementary'
 * @param {string} props['aria-label'] 无障碍标签
 * @param {string} props.containerId 渲染容器的ID，默认'floating-components-root'
 * @param {boolean} props.usePortal 是否使用Portal渲染，默认true
 */
const ScrollAwareFloating = ({
  children,
  className = "",
  hideDelay = 1000,
  scrollThreshold = 5,
  direction = "both",
  enabled = true,
  position = "bottom-center",
  style = {},
  role = "complementary",
  "aria-label": ariaLabel = "浮动组件",
  containerId = "floating-components-root",
  usePortal = true,
  ...props
}) => {
  const { isVisible, isAnimating } = useScrollAwareFloating({
    hideDelay,
    scrollThreshold,
    direction,
    enabled,
  });

  const { container: portalContainer } = useFloatingPortal(
    containerId,
    usePortal
  );

  // 根据位置生成CSS类名
  const positionClass = `position-${position.replace("-", "-")}`;

  const floatingElement = (
    <div
      className={`scroll-aware-floating ${isVisible ? "visible" : "hidden"} ${
        isAnimating ? "animating" : ""
      } ${positionClass} ${className}`}
      style={{
        ...style,
        pointerEvents: isVisible ? "auto" : "none",
      }}
      role={role}
      aria-label={ariaLabel}
      aria-hidden={!isVisible}
      {...props}
    >
      {children}
    </div>
  );

  // 如果使用Portal且容器已准备好，则渲染到Portal
  if (usePortal && portalContainer) {
    return createPortal(floatingElement, portalContainer);
  }

  // 否则渲染到当前位置
  return floatingElement;
};

export default ScrollAwareFloating;
