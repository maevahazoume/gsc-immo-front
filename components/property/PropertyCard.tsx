"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Heart, MapPin, Bed, Bath, Maximize2, ShieldCheck, Star } from "lucide-react";
import { useState } from "react";
import type { Property } from "@/lib/data";
import { formatPrice, formatSurface } from "@/lib/utils";

interface Props {
  property: Property;
  index?: number;
}

export function PropertyCard({ property, index = 0 }: Props) {
  const [liked, setLiked] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 card-hover"
    >
      {/* Image */}
      <Link href={`/biens/${property.slug}`} className="block relative aspect-[4/3] overflow-hidden">
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {property.isPremium && (
            <span className="bg-gold text-primary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-lg">
              <Star className="w-3 h-3 fill-current" />
              Premium
            </span>
          )}
          {property.isNew && (
            <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-lg">
              Nouveau
            </span>
          )}
          {property.isVerified && (
            <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-lg">
              <ShieldCheck className="w-3 h-3" />
              Vérifié
            </span>
          )}
        </div>

        {/* Like button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            setLiked(!liked);
          }}
          className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 backdrop-blur hover:bg-white flex items-center justify-center shadow-lg transition-all hover:scale-110"
        >
          <Heart
            className={`w-5 h-5 transition-all ${
              liked ? "fill-red-500 text-red-500" : "text-primary"
            }`}
          />
        </button>

        {/* Transaction type */}
        <div className="absolute bottom-3 left-3">
          <span className="bg-white/95 backdrop-blur text-primary px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider shadow-lg">
            {property.transaction === "vente" ? "À vendre" : "À louer"}
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="p-5">
        {/* Price */}
        <div className="flex items-baseline justify-between mb-2">
          <p className="font-display text-2xl font-bold text-primary">
            {formatPrice(property.price)}
            {property.transaction === "location" && (
              <span className="text-sm text-gray-500 font-normal">/mois</span>
            )}
          </p>
        </div>

        {/* Title */}
        <Link href={`/biens/${property.slug}`}>
          <h3 className="font-display text-lg font-semibold text-primary mb-2 line-clamp-1 group-hover:text-gold transition-colors">
            {property.title}
          </h3>
        </Link>

        {/* Location */}
        <div className="flex items-center gap-1 text-sm text-gray-500 mb-4">
          <MapPin className="w-4 h-4 text-gold shrink-0" />
          <span className="line-clamp-1">
            {property.neighborhood}, {property.city}
          </span>
        </div>

        {/* Features */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100 text-sm text-gray-600">
          {property.bedrooms > 0 && (
            <div className="flex items-center gap-1.5">
              <Bed className="w-4 h-4 text-gold" />
              <span className="font-medium">{property.bedrooms}</span>
            </div>
          )}
          {property.bathrooms > 0 && (
            <div className="flex items-center gap-1.5">
              <Bath className="w-4 h-4 text-gold" />
              <span className="font-medium">{property.bathrooms}</span>
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <Maximize2 className="w-4 h-4 text-gold" />
            <span className="font-medium">{formatSurface(property.surface)}</span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
