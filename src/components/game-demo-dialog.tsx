"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

type GameDemoDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  demoUrl: string;
};

export function GameDemoDialog({ open, onOpenChange, title, demoUrl }: GameDemoDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl h-4/5 p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            Playing a demo. Close the dialog to return to the portfolio.
          </DialogDescription>
        </DialogHeader>
        <div className="w-full h-full overflow-hidden p-6 pt-2">
          <iframe
            src={demoUrl}
            title={`${title} Demo`}
            className="w-full h-full border-0 rounded-md"
            allowFullScreen
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
