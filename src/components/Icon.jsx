import { Icon as IconifyIcon } from '@iconify/react';

/**
 * Shared icon wrapper – drop-in for the <iconify-icon> web component.
 * Usage: <Icon icon="mdi:home" size={24} color="var(--lime)" style={{...}} />
 */
export default function Icon({ icon, size = 20, color, style, className }) {
  return (
    <IconifyIcon
      icon={icon}
      width={size}
      height={size}
      color={color}
      style={style}
      className={className}
    />
  );
}
