import type { Episode } from '@/lib/types';
import EpisodeCard from '@/components/episode-card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

interface ContentRowProps {
  title: string;
  episodes: Episode[];
}

export default function ContentRow({ title, episodes }: ContentRowProps) {
  return (
    <div className="container mx-auto px-4 md:px-8">
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 font-headline">{title}</h2>
      <Carousel
        opts={{
          align: 'start',
          loop: false,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {episodes.map((episode) => (
            <CarouselItem key={episode.id} className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6 pl-4">
              <EpisodeCard episode={episode} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex" />
        <CarouselNext className="hidden md:flex" />
      </Carousel>
    </div>
  );
}
