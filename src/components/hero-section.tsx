'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Play, Plus } from 'lucide-react';
import TrailerModal from '@/components/trailer-modal';
import { findImage } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

export default function HeroSection() {
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  const heroImage = findImage('hero-banner');

  return (
    <>
      <section className="relative h-[80vh] md:h-[90vh] w-full flex items-center justify-start text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        
        <div className="relative z-10 container mx-auto px-4 md:px-8 max-w-2xl">
          <h1 className={cn(
            "text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter font-headline",
            "bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-300"
            )}>
            Chetna: The Series
          </h1>
          <p className="mt-4 text-lg md:text-xl text-neutral-200 max-w-prose">
            A story of friendship, memories, and unforgettable moments.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-white font-bold"
              onClick={() => setIsTrailerOpen(true)}
            >
              <Play className="mr-2 h-5 w-5 fill-current" />
              Play Trailer
            </Button>
            <Button size="lg" variant="secondary" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-bold">
              <Plus className="mr-2 h-5 w-5" />
              My List
            </Button>
          </div>
        </div>
      </section>
      <TrailerModal isOpen={isTrailerOpen} setIsOpen={setIsTrailerOpen} />
    </>
  );
}
