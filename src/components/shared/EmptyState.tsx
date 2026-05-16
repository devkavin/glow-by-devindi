import React from 'react';
import { SearchX } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel,
  onAction
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center bg-secondary/20 rounded-[2rem] border border-dashed border-border/50">
      <div className="h-20 w-20 rounded-full bg-background flex items-center justify-center mb-6">
        <SearchX className="h-10 w-10 text-muted-foreground/40" />
      </div>
      <h3 className="text-2xl font-heading mb-2">{title}</h3>
      <p className="text-muted-foreground max-w-sm mb-8 leading-relaxed">
        {description}
      </p>
      {actionLabel && onAction && (
        <Button variant="outline" onClick={onAction} className="rounded-full px-8">
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
