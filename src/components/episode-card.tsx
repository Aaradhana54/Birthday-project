import Image from 'next/image';
import type { Episode } from '@/lib/types';
import { Play, Plus, Info } from 'lucide-react';
import { findImage } from '@/lib/placeholder-images';
import AiSummary from './ai-summary';

interface EpisodeCardProps {
  episode: Episode;
}

export default function EpisodeCard({ episode }: EpisodeCardProps) {
  const image = findImage(episode.imageId);

  return (
    <div className="group relative aspect-[16/10] overflow-hidden rounded-lg shadow-lg transition-all duration-300 ease-in-out hover:!scale-110 hover:z-10">
      {image && (
        <Image
          src={image.imageUrl}
          alt={episode.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, (max-width: 1280px) 20vw, 16.6vw"
          data-ai-hint={image.imageHint}
        />
      )}
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="absolute bottom-0 left-0 right-0 p-3 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <h3 className="font-bold truncate text-sm md:text-base">{episode.title}</h3>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-2">
            <button className="h-8 w-8 rounded-full bg-accent text-white flex items-center justify-center hover:bg-accent/80 transition-colors">
              <Play className="h-4 w-4 fill-current" />
            </button>
            <button className="h-8 w-8 rounded-full bg-white/20 border border-white/50 text-white flex items-center justify-center hover:bg-white/40 transition-colors">
              <Plus className="h-4 w-4" />
            </button>
            <AiSummary episode={episode} />
          </div>
          <span className="text-xs text-neutral-300">{episode.duration}</span>
        </div>
      </div>
    </div>
  );
}
