import Image from "next/image";
import {
  BatteryCharging,
  CircuitBoard,
  Cpu,
  Earbuds,
  Fan,
  Gamepad,
  Gamepad2,
  Gpu,
  HardDrive,
  Headphones,
  Keyboard,
  MemoryStick,
  Mic,
  Monitor,
  Mouse,
  Package,
  PcCase,
  Plug,
  PlugZap,
  RectangleHorizontal,
  Router,
  Snowflake,
  Speaker,
  SteeringWheel,
  Usb,
  Watch,
  Webcam,
  type LucideIcon,
} from "lucide-react";
import { IMAGE_FILES } from "@/data/image-manifest";
import { cn } from "@/lib/cn";

const FILES = new Set(IMAGE_FILES);

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  keyboards: Keyboard,
  mice: Mouse,
  headsets: Headphones,
  monitors: Monitor,
  webcams: Webcam,
  mousepads: RectangleHorizontal,
  microphones: Mic,
  controllers: Gamepad2,
  accessories: Usb,
  "processors-cpu": Cpu,
  motherboards: CircuitBoard,
  "graphics-cards-gpu": Gpu,
  "ram-memory": MemoryStick,
  "storage-ssd-hdd": HardDrive,
  "power-supplies-psu": PlugZap,
  "pc-cases": PcCase,
  "cpu-coolers": Snowflake,
  "case-fans": Fan,
  ps5: Gamepad,
  "steering-wheels": SteeringWheel,
  speakers: Speaker,
  "power-banks": BatteryCharging,
  chargers: Plug,
  "earbuds-earphones": Earbuds,
  "smart-watches-smart-bands": Watch,
  "wifi-routers": Router,
};

export function categoryIcon(categorySlug?: string): LucideIcon {
  return (categorySlug && CATEGORY_ICONS[categorySlug]) || Package;
}

/** True when the image file is in /public (see scripts/build-image-manifest.mjs). */
export function imageExists(src: string): boolean {
  return FILES.has(src);
}

type ProductImageProps = {
  src: string;
  alt: string;
  /** Category slug, used for the placeholder icon. */
  category?: string;
  /** Product name shown on the placeholder. */
  label?: string;
  /** 0 = main studio image, 1 = second (hover / lifestyle) image. */
  variant?: 0 | 1;
  sizes: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
};

/**
 * Renders the product photo when it exists, otherwise a calm placeholder:
 * a white (light) / charcoal (dark) square with a line-art category icon and the product name.
 * Always fills its parent; give the parent an aspect ratio (e.g. `aspect-square`) to avoid layout shift.
 */
export function ProductImage({
  src,
  alt,
  category,
  label,
  variant = 0,
  sizes,
  priority = false,
  className,
  imageClassName,
}: ProductImageProps) {
  if (imageExists(src)) {
    return (
      <div className={cn("absolute inset-0", className)}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("object-cover", imageClassName)}
        />
      </div>
    );
  }

  const Icon = categoryIcon(category);
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "absolute inset-0 flex flex-col items-center justify-center gap-3 overflow-hidden px-4 text-center",
        variant === 0 ? "bg-surface" : "bg-surface-2",
        className,
      )}
    >
      <Icon
        aria-hidden="true"
        strokeWidth={variant === 0 ? 0.9 : 0.7}
        className={cn(
          "text-muted/70",
          variant === 0 ? "size-[34%]" : "size-[46%] translate-x-[8%] -rotate-12 text-olive/60",
        )}
      />
      {label && variant === 0 && (
        <span aria-hidden="true" className="line-clamp-2 max-w-[85%] text-xs leading-snug text-muted">
          {label}
        </span>
      )}
    </div>
  );
}

/** 4:3 category cover. Without a photo it shows a Graphite tile (the cover photos are dark) with an olive icon. */
export function CategoryImage({
  src,
  alt,
  category,
  sizes,
  priority = false,
  className,
}: {
  src: string;
  alt: string;
  category: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  if (imageExists(src)) {
    return (
      <div className={cn("absolute inset-0", className)}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }
  const Icon = categoryIcon(category);
  return (
    <div role="img" aria-label={alt} className={cn("absolute inset-0 flex items-center justify-center bg-charcoal", className)}>
      <Icon aria-hidden="true" strokeWidth={0.8} className="size-[38%] text-olive-on-dark" />
    </div>
  );
}
