'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Mail, Heart } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const [isOpening, setIsOpening] = useState(false);
  const container = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.set('.letter-container', { perspective: 1000 });
      gsap.set('.envelope', { transformStyle: 'preserve-3d' });
      gsap.set(['.envelope-front', '.envelope-flap'], {
        backfaceVisibility: 'hidden',
      });
      gsap.from('.page-container', { opacity: 0, duration: 1, delay: 0.5 });

      // Floating animation for the envelope
      if (!isOpening) {
        gsap.to('.letter-container', {
          y: -15,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: 'power1.inOut',
        });
      }
    },
    { scope: container, dependencies: [isOpening] }
  );

  const openEnvelope = () => {
    if (isOpening) return;
    setIsOpening(true);

    // Stop floating animation and clear any in-progress tweens
    gsap.killTweensOf('.letter-container');

    const tl = gsap.timeline({
      onComplete: () => {
        router.push('/letters/beginning');
      },
    });

    tl.to('.letter-container', { y: -50, duration: 0.4, ease: 'power2.out' })
      .to(
        '.envelope-flap',
        {
          duration: 0.7,
          rotationX: 180,
          ease: 'power2.inOut',
        },
        '-=0.2'
      )
      .to(
        '.letter',
        {
          duration: 0.8,
          y: '-160%',
          ease: 'power3.out',
        },
        '-=0.4'
      )
      .to(
        '.envelope',
        {
          duration: 0.6,
          scale: 0.8,
          opacity: 0,
          rotationZ: -10,
          ease: 'power3.in',
        },
        '-=0.4'
      )
      .to(
        '.page-container > p',
        {
          duration: 0.4,
          opacity: 0,
          ease: 'power2.in',
        },
        '<'
      );
  };

  return (
    <main
      ref={container}
      className="page-container flex min-h-screen flex-col items-center justify-center bg-background p-8 overflow-hidden"
    >
      <div
        className="letter-container cursor-pointer group"
        onClick={openEnvelope}
      >
        <div className="envelope relative w-[22rem] h-[15rem]">
          <div className="letter absolute w-[20rem] h-[13.5rem] bg-secondary top-1 left-[1rem] rounded-md shadow-inner transition-all duration-300 group-hover:-translate-y-8 flex items-center justify-center">
            <Heart
              className="text-primary/50"
              size={64}
              strokeWidth={1}
              fill="currentColor"
            />
          </div>
          <div className="envelope-flap absolute w-full h-1/2 bg-accent top-0 origin-bottom border-b border-border/50"></div>
          <div className="envelope-front absolute w-full h-full bg-secondary top-0 rounded-lg shadow-lg flex flex-col items-center justify-center text-center p-4">
            <p className="font-handwriting text-3xl text-accent/80">
              Happy Birthday
            </p>
            <p className="font-handwriting text-5xl text-accent mt-1">Chetna</p>
          </div>
        </div>
      </div>
      <p className="mt-16 text-2xl text-foreground/80 font-handwriting flex items-center gap-2">
        A few letters for you...
        <Mail className="w-6 h-6 text-accent" />
      </p>
    </main>
  );
}
