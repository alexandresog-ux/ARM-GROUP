import Image from 'next/image'

interface HeroImageProps {
  src: string
  className?: string
  priority?: boolean
}

export function HeroImage({
  src,
  className = 'opacity-60',
  priority = true,
}: HeroImageProps) {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <Image
        src={src}
        alt=""
        fill
        priority={priority}
        sizes="100vw"
        className={`object-cover ${className}`}
      />
    </div>
  )
}
