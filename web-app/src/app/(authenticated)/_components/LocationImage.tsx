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
    <div>
      {logo_url && !imageError ? (
        <div className="w-[164.67px] h-[164.67px] bg-white flex justify-center items-center rounded-lg overflow-hidden">
          <Image
            width={192}
            height={192}
            src={logo_url}
            alt={name}
            className="object-contain rounded-lg"
            onError={() => {
              setImageError(true);
            }}
          />
        </div>
      ) : (
        <div className="bg-gray-100 flex flex-col justify-center items-center rounded-lg w-[164.67px] h-[164.67px]">
          <UtensilsCrossed color="#6B7280" />
          <p className="text-xs text-gray-400 mt-2 text-center">
            No image available
          </p>
        </div>
      )}
    </div>
  );
}
