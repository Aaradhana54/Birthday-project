import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { findImage } from '@/lib/placeholder-images';

export default function BondSection() {
    const bondImage = findImage('bond-image');
  return (
    <div className="container mx-auto px-4 md:px-8">
      <h2 className="text-center text-3xl md:text-4xl font-bold text-white mb-8 font-headline">
        Our Bond
      </h2>
      <Card className="bg-card/50 border-border/50 backdrop-blur-sm overflow-hidden">
        <div className="grid md:grid-cols-2 items-center">
          <div className="p-6 md:p-10 text-center md:text-left">
            <h3 className="text-2xl font-semibold text-primary mb-4">
              More Than Just Roommates
            </h3>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
              For three years, we haven't just shared a space; we've shared
              laughter, tears, dreams, and countless bowls of instant noodles at
              3 AM. You've been my confidante, my partner-in-crime, and the
              person I can always be my truest self with.
            </p>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed mt-4">
              This series is a small tribute to the massive role you play in my
              life. Here's to all the memories we've made and all the ones yet
              to come.
            </p>
          </div>
          <div className="relative h-64 md:h-full min-h-[300px]">
            {bondImage && (
                <Image 
                    src={bondImage.imageUrl}
                    alt={bondImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={bondImage.imageHint}
                />
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
