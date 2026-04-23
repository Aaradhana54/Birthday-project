'use client';

import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog';

interface TrailerModalProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export default function TrailerModal({ isOpen, setIsOpen }: TrailerModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="bg-black border-neutral-800 p-0 max-w-4xl w-full aspect-video">
        <iframe
          width="100%"
          height="100%"
          src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="rounded-lg"
        ></iframe>
      </DialogContent>
    </Dialog>
  );
}
