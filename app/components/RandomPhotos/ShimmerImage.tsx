"use client";

import Image, { ImageProps } from "next/image";
import { useState } from "react";

interface ShimmerImageProps extends Omit<ImageProps, "src"> {
  src: string;
  alt: string;
}

export default function ShimmerImage({
  src,
  alt,
}: ShimmerImageProps) {
  const [loading, setLoading] = useState(true);

  return (
    <div
      className={`relative overflow-hidden rounded-lg w-full h-full`}
    >
      {loading && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-300 via-gray-200 to-gray-300" />
      )}
      <Image
        src={src}
        alt={alt}
        fill
        className={`object-cover transition-opacity duration-500 ${
          loading ? "opacity-0" : "opacity-100"
        }`}
        onLoad={() => setLoading(false)}
      />
    </div>
  );
}
