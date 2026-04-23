'use client';

import { useFormState } from 'react-dom';
import { Info, Loader2, ServerCrash } from 'lucide-react';
import type { Episode } from '@/lib/types';
import { getAiSummary, type AiSummaryState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';


interface AiSummaryProps {
  episode: Episode;
}

function SubmitButton() {
    // This is a placeholder for the pending state from useFormStatus, which is experimental
  return (
    <Button type="submit" variant="primary" size="sm" className="w-full bg-primary text-primary-foreground">
      Generate Insights
    </Button>
  );
}

export default function AiSummary({ episode }: AiSummaryProps) {
  const initialState: AiSummaryState = { data: null, error: null, timestamp: Date.now() };
  const [state, formAction] = useFormState(getAiSummary, initialState);
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  
  useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: "AI Error",
        description: state.error,
      });
    }
  }, [state.error, state.timestamp, toast]);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <button className="h-8 w-8 rounded-full bg-white/20 border border-white/50 text-white flex items-center justify-center hover:bg-white/40 transition-colors">
          <Info className="h-4 w-4" />
          <span className="sr-only">Get AI Summary</span>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-80 bg-background border-border shadow-2xl">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">AI Episode Insights</h4>
            <p className="text-sm text-muted-foreground">
              Get a fresh, cinematic take on this memory.
            </p>
          </div>
          
          {!state.data && (
            <form action={formAction}>
              <input type="hidden" name="description" value={episode.description} />
              <SubmitButton />
            </form>
          )}

          {state.data && (
             <div className="space-y-4 text-sm">
                <div>
                    <h5 className="font-semibold text-primary mb-1">Narrative Summary</h5>
                    <p className="text-muted-foreground">{state.data.narrativeSummary}</p>
                </div>
                <div>
                    <h5 className="font-semibold text-primary mb-2">Fresh Perspectives</h5>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                        {state.data.freshPerspectives.map((p, i) => <li key={i}>{p}</li>)}
                    </ul>
                </div>
             </div>
          )}

          {state.error && (
            <Alert variant="destructive">
                <ServerCrash className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{state.error}</AlertDescription>
            </Alert>
          )}

        </div>
      </PopoverContent>
    </Popover>
  );
}
