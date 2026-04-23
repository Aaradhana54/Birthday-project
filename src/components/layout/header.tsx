import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-2 bg-gradient-to-b from-black/80 to-transparent transition-all duration-300 h-20">
      <div className="flex items-center gap-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-accent">C</span>
          <h1 className="text-xl md:text-2xl font-bold text-white tracking-wider font-headline">
            Chetna: The Series
          </h1>
        </Link>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" className="text-white hover:bg-white/10">
          Home
        </Button>
        <Button variant="ghost" className="text-white hover:bg-white/10">
          Series
        </Button>
      </div>
    </header>
  );
}
