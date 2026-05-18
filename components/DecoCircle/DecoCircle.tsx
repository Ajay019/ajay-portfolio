import styles from './DecoCircle.module.css'

type Variant = 'filled' | 'outline' | 'mixed' | 'dot' | 'ghost'

interface DecoCircleProps {
  variant: Variant
  size: number
  top?: number
  bottom?: number
  left?: number
  right?: number
  opacity?: number
  transform?: string
}

export default function DecoCircle({ variant, size, top, bottom, left, right, opacity, transform }: DecoCircleProps) {
  return (
    <div
      data-deco-circle
      aria-hidden="true"
      className={`${styles.base} ${styles[variant]}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        ...(top !== undefined && { top: `${top}px` }),
        ...(bottom !== undefined && { bottom: `${bottom}px` }),
        ...(left !== undefined && { left: `${left}px` }),
        ...(right !== undefined && { right: `${right}px` }),
        ...(opacity !== undefined && { opacity }),
        ...(transform && { transform }),
      }}
    />
  )
}
