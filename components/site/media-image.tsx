import Image from 'next/image'
import { cn } from '@/lib/utils'

type MediaImageProps = {
  src: string
  alt: string
  className?: string
  imageClassName?: string
  priority?: boolean
  sizes?: string
  overlay?: 'navy' | 'blue' | 'none'
}

export function MediaImage({
  src,
  alt,
  className,
  imageClassName,
  priority = false,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  overlay = 'none',
}: MediaImageProps) {
  return (
    <div className={cn('relative overflow-hidden', className)}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={cn('object-cover', imageClassName)}
      />
      {overlay === 'navy' && (
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-navy/85 via-navy/55 to-navy/30" />
      )}
      {overlay === 'blue' && (
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/80 via-primary/25 to-transparent" />
      )}
    </div>
  )
}