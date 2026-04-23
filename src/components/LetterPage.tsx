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
  const container = useRef(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // This ensures Math.random() is only called on the client
    setIsClient(true);
  }, []);

  useGSAP(
    () => {
      // Don't run animation on server or before client-side hydration
      if (!isClient) return;

      const memoryItems = gsap.utils.toArray('.memory-item-wrapper');
      const navButtons = gsap.utils.toArray('.carousel-nav');
      const memoriesTitle = '.memories-title';

      // Hide everything initially to prevent FOUC (Flash of Unstyled Content)
      gsap.set(container.current, { opacity: 1, visibility: 'hidden' });
      gsap.set(memoryItems, { visibility: 'hidden' });
      gsap.set(navButtons, { opacity: 0 });

      // Master timeline
      const masterTl = gsap.timeline({
        delay: 0.3,
        onStart: () => {
          gsap.set(container.current, { visibility: 'visible' });
        },
      });

      masterTl.from(memoriesTitle, {
        opacity: 0,
        y: -30,
        duration: 0.8,
        ease: 'power3.out',
      });

      // For each item, create a fly-in animation
      memoryItems.forEach((item, index) => {
        // Set initial state (randomly scattered)
        gsap.set(item, {
          visibility: 'visible',
          x: gsap.utils.random(
            -window.innerWidth / 2.5,
            window.innerWidth / 2.5
          ),
          y: gsap.utils.random(
            -window.innerHeight / 2.5,
            window.innerHeight / 2.5
          ),
          rotation: gsap.utils.random(-60, 60),
          scale: 1.5,
          opacity: 0,
        });

        // Add to timeline
        masterTl.to(
          item,
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
          },
          0.5 + index * 0.08 // Stagger the start time
        );
      });

      // Fade in the navigation buttons after the items are in place
      masterTl.to(navButtons, { opacity: 1, duration: 0.5 }, '-=0.5');
    },
    { scope: container, dependencies: [isClient] }
  );

  return (
    <div ref={container}>
      <h1 className="memories-title text-5xl md:text-6xl font-handwriting text-accent mb-12 text-center">
        Our Memories
      </h1>
      <Carousel
        opts={{
          loop: true,
        }}
        className="w-full max-w-sm mx-auto"
      >
        <CarouselContent>
          {content.map((memory) => (
            <CarouselItem key={memory.id}>
              <div className="p-1 memory-item-wrapper">
                <div className="bg-white p-4 rounded-lg shadow-xl">
                  <div className="relative aspect-video mb-4 rounded-md overflow-hidden flex items-center justify-center">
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
                        src={memory.url}
                        controls
                        className="w-full h-full object-cover"
                      >
                        Your browser does not support the video tag.
                      </video>
                    )}
                  </div>
                  <p className="text-center text-lg text-foreground/80 font-sans">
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
              <div className="absolute w-full h-full backface-hidden bg-primary rounded-lg shadow-lg flex items-center justify-center p-6 transform rotate-y-180 text-center">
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
          <Button asChild variant="ghost">
            <Link
              href={`/letters/${prevLetterSlug}`}
              className="flex items-center gap-2 text-accent hover:text-accent/80 transition-colors"
            >
              <ChevronLeft />
              Previous Letter
            </Link>
          </Button>
        ) : (
          <div></div>
        )}

        {nextLetterSlug ? (
          <Button asChild variant="ghost">
            <Link
              href={`/letters/${nextLetterSlug}`}
              className="flex items-center gap-2 text-accent hover:text-accent/80 transition-colors"
            >
              Next Letter
              <ChevronRight />
            </Link>
          </Button>
        ) : (
          <Button asChild variant="ghost" disabled>
            <Link
              href={`/`}
              className="flex items-center gap-2 text-accent hover:text-accent/80 transition-colors"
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
          Thank you for being my roommate, my best friend, and my safe place for
          the past 3 years.
        </p>
      </div>
    </div>
  );
}
