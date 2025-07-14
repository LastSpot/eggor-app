"use client";

import Image from "next/image";
import { useState } from "react";
import { UtensilsCrossed } from "lucide-react";

interface LocationImageProps {
  logo_url?: string;
  name: string;
  size?: "small" | "large";
  className?: string;
}

export default function LocationImage({ logo_url, name }: LocationImageProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="w-40 h-40 bg-white flex justify-center items-center rounded-lg overflow-hidden">
      {logo_url && !imageError ? (
        <Image
          width={160}
          height={160}
          src={logo_url}
          alt={name}
          className="w-full h-full object-cover"
          onError={() => {
            setImageError(true);
          }}
        />
      ) : (
        <div className="bg-gray-100 flex flex-col justify-center items-center w-full h-full">
          <UtensilsCrossed color="#6B7280" />
          <p className="text-xs text-gray-400 mt-2 text-center">
            No image available
          </p>
        </div>
      )}
    </div>
  );
}
