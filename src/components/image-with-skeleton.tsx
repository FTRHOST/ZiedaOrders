
"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

// Custom props to exclude from being passed to the NextImage component
type ImageWithSkeletonProps = ImageProps & {
    'data-ai-hint'?: string;
};


export function ImageWithSkeleton({
  className,
  ...props
}: ImageWithSkeletonProps) {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="relative w-full h-full">
      {isLoading && <Skeleton className={cn("absolute inset-0 h-full w-full", className)} />}
      <Image
        fill
        className={cn(
          "transition-opacity duration-300 object-cover",
          isLoading ? "opacity-0" : "opacity-100",
          className
        )}
        onLoad={() => setIsLoading(false)}
        onError={() => setIsLoading(false)} // Also stop loading on error
        {...props}
      />
    </div>
  );
}
