'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { type Letter, type Memory, type OpenWhenCard } from '@/lib/types';
import Image from 'next/image';
import { Button } from './ui/button';
import Confetti from './confetti';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from './ui/carousel';

// Individual Letter Components

function BeginningLetter({ content }: { content: any }) {
  const container = useRef(null);
  useGSAP(
    () => {
      gsap.from('.letter-p', {
        opacity: 0,
        y: 20,
        duration: 0.8,
        stagger: 0.5,
        ease: 'power3.out',
      });
    },
    { scope: container }
  );

  return (
    <div ref={container}>
      <h1 className="text-5xl md:text-6xl font-handwriting text-accent mb-8">
        {content.title}
      </h1>
      <div className="space-y-6 text-lg md:text-xl text-foreground/80 leading-relaxed max-w-2xl mx-auto">
        {content.paragraphs.map((p: string, i: number) => (
          <p key={i} className="letter-p">
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}

function MemoriesLetter({ content }: { content: Memory[] }) {
  const container = useRef<HTMLDivElement>(null);
  const [isClient, setIsClient] = useState(false);
  const [api, setApi] = useState<CarouselApi>();
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    videoRefs.current = videoRefs.current.slice(0, content.length);
  }, [content]);

  useEffect(() => {
    if (!api || !isClient) {
      return;
    }

    const onSelect = () => {
      const selectedIndex = api.selectedScrollSnap();
      videoRefs.current.forEach((video, index) => {
        if (video) {
          if (index === selectedIndex) {
            video.play().catch((e) => console.error('Autoplay was prevented:', e));
          } else {
            video.pause();
          }
        }
      });
    };

    onSelect(); // Call on init
    api.on('select', onSelect);
    api.on('reInit', onSelect);

    return () => {
      if (api) {
        api.off('select', onSelect);
        api.off('reInit', onSelect);
      }
    };
  }, [api, isClient, content]);


  useGSAP(
    () => {
      if (!isClient || !container.current) return;

      const animatedCards = gsap.utils.toArray('.animated-card');
      const animationLayer = '.animation-layer';
      const title = '.memories-title';
      const carouselWrapper = '.carousel-wrapper';

      gsap.set(carouselWrapper, { visibility: 'hidden', opacity: 0 });
      gsap.set(animatedCards, { opacity: 0 });

      const tl = gsap.timeline({
        delay: 0.2,
        onComplete: () => {
          gsap.set(animationLayer, { display: 'none' });
          gsap.to(carouselWrapper, {
            visibility: 'visible',
            opacity: 1,
            duration: 0.5,
          });
        },
      });

      // 1. Animate title
      tl.from(title, {
        opacity: 0,
        y: -30,
        duration: 0.8,
        ease: 'power3.out',
      });

      // 2. Scatter photos from center
      animatedCards.forEach((card) => {
        gsap.set(card, {
          position: 'absolute',
          top: '50%',
          left: '50%',
          xPercent: -50,
          yPercent: -50,
        });

        tl.to(
          card,
          {
            opacity: 1,
            x: () =>
              gsap.utils.random(
                -window.innerWidth * 0.2,
                window.innerWidth * 0.2
              ),
            y: () =>
              gsap.utils.random(
                -window.innerHeight * 0.2,
                window.innerHeight * 0.2
              ),
            rotation: () => gsap.utils.random(-30, 30),
            duration: 1,
            ease: 'power2.out',
          },
          0.5
        );
      });

      // 3. Hold for 1 second (total animation is ~2s)
      tl.to({}, { duration: 1 });

      // 4. Gather photos back to center
      tl.to(animatedCards, {
        x: 0,
        y: 0,
        rotation: () => gsap.utils.random(-8, 8),
        duration: 1.2,
        ease: 'power3.inOut',
        stagger: 0.05,
      });

      // 5. Fade out the animated stack
      tl.to(animatedCards, {
        opacity: 0,
        duration: 0.5,
        ease: 'power2.in',
      });
    },
    { scope: container, dependencies: [isClient] }
  );

  return (
    <div ref={container} className="relative min-h-[70vh]">
      <h1 className="memories-title text-5xl md:text-6xl font-handwriting text-accent mb-12 text-center relative z-10">
        Our Memories
      </h1>

      <div className="animation-layer absolute inset-0 flex items-center justify-center -top-16">
        {content.map((memory) => (
          <div
            key={`${memory.id}-anim`}
            className="animated-card w-[180px] sm:w-[200px] aspect-[3/4]"
          >
            <div className="w-full h-full bg-white p-2 sm:p-3 rounded-lg shadow-2xl">
              {memory.type === 'image' ? (
                <Image
                  src={memory.url}
                  alt={memory.caption}
                  fill
                  className="object-cover rounded-md"
                  sizes="230px"
                  data-ai-hint={memory.imageHint}
                />
              ) : (
                <video
                  src={memory.url}
                  muted
                  autoPlay
                  loop
                  playsInline
                  className="w-full h-full object-cover rounded-md"
                />
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="carousel-wrapper" style={{ visibility: 'hidden' }}>
        <Carousel
          setApi={setApi}
          opts={{
            loop: true,
          }}
          className="w-full max-w-[230px] sm:max-w-[250px] mx-auto"
        >
          <CarouselContent>
            {content.map((memory, index) => (
              <CarouselItem key={memory.id} className="memory-item-wrapper">
                <div className="p-1">
                  <div className="bg-white p-3 rounded-lg shadow-xl">
                    <div className="relative aspect-[3/4] mb-4 rounded-md overflow-hidden">
                      {memory.type === 'image' ? (
                        <Image
                          src={memory.url}
                          alt={memory.caption}
                          fill
                          className="object-cover"
                          data-ai-hint={memory.imageHint}
                        />
                      ) : (
                        <video
                          ref={(el) => (videoRefs.current[index] = el)}
                          src={memory.url}
                          muted
                          loop
                          playsInline
                          className="w-full h-full object-cover"
                        >
                          Your browser does not support the video tag.
                        </video>
                      )}
                    </div>
                    <p className="text-center text-base text-foreground/80 font-sans">
                      {memory.caption}
                    </p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="ml-[-50px] md:ml-[-80px] carousel-nav" />
          <CarouselNext className="mr-[-50px] md:mr-[-80px] carousel-nav" />
        </Carousel>
      </div>
    </div>
  );
}

function MeaningLetter({ content }: { content: any }) {
  const container = useRef(null);
  useGSAP(
    () => {
      gsap.from('.letter-line', {
        opacity: 0,
        y: 20,
        duration: 1,
        stagger: 0.7,
        ease: 'expo.out',
      });
    },
    { scope: container }
  );

  return (
    <div ref={container} className="text-center">
      <h1 className="text-5xl md:text-6xl font-handwriting text-accent mb-8">
        {content.title}
      </h1>
      <div className="space-y-4 text-xl md:text-2xl text-foreground/80 leading-loose max-w-3xl mx-auto">
        {content.paragraphs.map((p: string, i: number) => (
          <p key={i} className="letter-line">
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}

function OpenWhenLetter({ content }: { content: OpenWhenCard[] }) {
  const [activeCard, setActiveCard] = React.useState<string | null>(null);

  const openCard = (id: string) => {
    if (activeCard === id) {
      setActiveCard(null); // Close if already open
    } else {
      setActiveCard(id);
    }
  };

  return (
    <div className="text-center">
      <h1 className="text-5xl md:text-6xl font-handwriting text-accent mb-12">
        Open When...
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {content.map((card) => (
          <div key={card.id} className="perspective-1000">
            <div
              className="relative w-full h-48 cursor-pointer transition-transform duration-700 transform-style-preserve-3d"
              style={{
                transform: activeCard === card.id ? 'rotateY(180deg)' : 'none',
              }}
              onClick={() => openCard(card.id)}
            >
              {/* Front of card */}
              <div className="absolute w-full h-full backface-hidden bg-secondary rounded-lg shadow-lg flex items-center justify-center p-4 text-center">
                <h3 className="text-2xl font-handwriting text-secondary-foreground">
                  {card.trigger}
                </h3>
              </div>
              {/* Back of card */}
              <div className="absolute w-full h-full backface-hidden bg-primary/80 rounded-lg shadow-lg flex items-center justify-center p-6 transform rotate-y-180 text-center">
                <p className="text-primary-foreground text-lg">
                  {card.message}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BirthdayLetter({ content }: { content: any }) {
  const container = useRef(null);
  useGSAP(
    () => {
      gsap.from('.birthday-title', {
        opacity: 0,
        scale: 0.5,
        duration: 1,
        ease: 'elastic.out(1, 0.5)',
      });
      gsap.from('.birthday-p', {
        opacity: 0,
        y: 20,
        stagger: 0.5,
        delay: 0.5,
        ease: 'power3.out',
      });
    },
    { scope: container }
  );

  return (
    <div ref={container} className="text-center relative">
      <Confetti />
      <h1 className="birthday-title text-6xl md:text-8xl font-handwriting text-accent mb-8">
        {content.title}
      </h1>
      <div className="space-y-6 text-lg md:text-xl text-foreground/80 leading-relaxed max-w-2xl mx-auto">
        {content.paragraphs.map((p: string, i: number) => (
          <p key={i} className="birthday-p">
            {p}
          </p>
        ))}
        <p className="birthday-p pt-8 font-handwriting text-2xl">
          {content.endnote}
        </p>
      </div>
    </div>
  );
}

// Main Page Component
export default function LetterPage({
  letter,
  content,
  prevLetterSlug,
  nextLetterSlug,
}: {
  letter: Letter;
  content: any;
  prevLetterSlug: string | null;
  nextLetterSlug: string | null;
}) {
  const container = useRef(null);

  useGSAP(
    () => {
      gsap.from(container.current, {
        opacity: 0,
        duration: 1.2,
        ease: 'power3.inOut',
      });
    },
    { scope: container }
  );

  const renderLetter = () => {
    switch (letter.type) {
      case 'beginning':
        return <BeginningLetter content={content} />;
      case 'memories':
        return <MemoriesLetter content={content} />;
      case 'meaning':
        return <MeaningLetter content={content} />;
      case 'open-when':
        return <OpenWhenLetter content={content} />;
      case 'birthday':
        return <BirthdayLetter content={content} />;
      default:
        return null;
    }
  };

  return (
    <div ref={container} className="w-full">
      <div className="bg-white/50 backdrop-blur-sm shadow-2xl rounded-lg p-8 md:p-16 min-h-[70vh] relative">
        {renderLetter()}
      </div>

      {/* Navigation */}
      <div className="mt-12 flex justify-between items-center">
        {prevLetterSlug ? (
          <Button asChild variant="ghost" className="text-accent hover:text-accent">
            <Link
              href={`/letters/${prevLetterSlug}`}
              className="flex items-center gap-2 transition-colors"
            >
              <ChevronLeft />
              Previous Letter
            </Link>
          </Button>
        ) : (
          <div></div>
        )}

        {nextLetterSlug ? (
          <Button asChild variant="ghost" className="text-accent hover:text-accent">
            <Link
              href={`/letters/${nextLetterSlug}`}
              className="flex items-center gap-2 transition-colors"
            >
              Next Letter
              <ChevronRight />
            </Link>
          </Button>
        ) : (
          <Button asChild variant="ghost" disabled>
            <Link
              href={`/`}
              className="flex items-center gap-2 text-accent transition-colors"
            >
              Back to start
              <ChevronRight />
            </Link>
          </Button>
        )}
      </div>

      <div className="text-center mt-12 text-muted-foreground/70">
        <p>Happy Birthday Chetna ❤️</p>
        <p className="text-sm">
          Thank you for being my roommate, and my safe place for
          the past 3 years.
        </p>
      </div>
    </div>
  );
}
