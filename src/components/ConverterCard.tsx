import React, { useState, useEffect, useImperativeHandle, forwardRef } from 'react';
import { Link2, Download, CheckCircle, AlertCircle, Loader2, Music } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { QualitySelector } from '@/components/QualitySelector';
import { useDownloadHistory } from '@/hooks/useDownloadHistory';

type ConversionState = 'idle' | 'loading' | 'success' | 'error';

const validateYouTubeUrl = (url: string): boolean => {
  const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com\/(watch\?v=|embed\/|v\/)|youtu\.be\/)[a-zA-Z0-9_-]{11}/;
  return youtubeRegex.test(url);
};

const extractVideoTitle = (url: string): string => {
  // In a real app, this would fetch the actual video title via API
  const videoId = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/)?.[1];
  return videoId ? `YouTube Video (${videoId})` : 'Unknown Video';
};

export interface ConverterCardRef {
  prefill: (url: string, quality: string) => void;
}

export const ConverterCard = forwardRef<ConverterCardRef>((_, ref) => {
  const [url, setUrl] = useState('');
  const [quality, setQuality] = useState('320');
  const [state, setState] = useState<ConversionState>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const { addToHistory } = useDownloadHistory();

  useImperativeHandle(ref, () => ({
    prefill: (newUrl: string, newQuality: string) => {
      setUrl(newUrl);
      setQuality(newQuality);
      setState('idle');
      setErrorMessage('');
    },
  }));

  const handleConvert = async () => {
    if (!url.trim()) return;

    if (!validateYouTubeUrl(url)) {
      setState('error');
      setErrorMessage('Please enter a valid YouTube URL');
      return;
    }

    setState('loading');
    setErrorMessage('');

    // Simulate conversion process (UI only)
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Add to history
    addToHistory({
      url: url.trim(),
      title: extractVideoTitle(url),
      quality,
    });
    
    setState('success');
  };

  const handleReset = () => {
    setUrl('');
    setState('idle');
    setErrorMessage('');
  };

  const isButtonDisabled = !url.trim() || state === 'loading';

  return (
    <div className="glass-card rounded-2xl p-8 md:p-10 w-full max-w-xl animate-slide-up">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-5">
          <Music className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
          YouTube to MP3 Converter
        </h1>
        <p className="text-muted-foreground text-sm md:text-base">
          Paste a YouTube link and download high-quality audio
        </p>
      </div>

      {/* Input Section */}
      <div className="space-y-4">
        <div className={`relative input-glow rounded-xl transition-all duration-200 ${state === 'error' ? 'ring-2 ring-destructive' : ''}`}>
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
            <Link2 className="w-5 h-5" />
          </div>
          <input
            type="text"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              if (state === 'error') {
                setState('idle');
                setErrorMessage('');
              }
              if (state === 'success') {
                setState('idle');
              }
            }}
            placeholder="Paste YouTube link here…"
            className="w-full h-14 pl-12 pr-4 bg-background border border-input rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            disabled={state === 'loading'}
          />
        </div>

        {/* Error Message */}
        {state === 'error' && errorMessage && (
          <div className="flex items-center gap-2 text-destructive text-sm animate-fade-in">
            <AlertCircle className="w-4 h-4" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Quality Selector */}
        <QualitySelector value={quality} onChange={setQuality} disabled={state === 'loading'} />

        {/* Action Button */}
        {state === 'success' ? (
          <div className="space-y-3 animate-fade-in">
            <Button 
              variant="success" 
              size="xl" 
              className="w-full"
              onClick={() => {
                // Download action would go here
              }}
            >
              <CheckCircle className="w-5 h-5" />
              Download Ready
            </Button>
            <Button 
              variant="ghost" 
              size="default" 
              className="w-full text-muted-foreground"
              onClick={handleReset}
            >
              Convert Another
            </Button>
          </div>
        ) : (
          <Button
            variant="download"
            size="xl"
            className="w-full"
            disabled={isButtonDisabled}
            onClick={handleConvert}
          >
            {state === 'loading' ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Converting…
              </>
            ) : (
              <>
                <Download className="w-5 h-5" />
                Download MP3
              </>
            )}
          </Button>
        )}
      </div>

      {/* Footer */}
      <p className="text-center text-muted-foreground text-xs mt-8">
        For personal use only
      </p>
    </div>
  );
});

ConverterCard.displayName = 'ConverterCard';
