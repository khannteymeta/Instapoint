import * as React from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";

interface ImagePreviewModalProps {
  images: string[];
  name: string;
  isOpen: boolean;
  onClose: () => void;
}

export function ImagePreviewModal({
  images,
  name,
  isOpen,
  onClose,
}: ImagePreviewModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);

  const handlePrevious = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex > 0 ? prevIndex - 1 : images.length - 1
    );
  };

  const handleNext = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex < images.length - 1 ? prevIndex + 1 : 0
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-xl">
        <ScrollArea className="max-h-[calc(90vh-8rem)]">
          <div className="relative aspect-square flex items-center justify-center">
            <Zoom>
              <img
                src={images[currentImageIndex]}
                alt={`${name} image ${currentImageIndex + 1}`}
                className="object-cover rounded-md"
              />
            </Zoom>
          </div>
        </ScrollArea>
        {images.length > 1 && (
          <div className="flex justify-between items-center mt-4">
            <Button variant="outline" size="icon" onClick={handlePrevious}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span>
              {currentImageIndex + 1} / {images.length}
            </span>
            <Button variant="outline" size="icon" onClick={handleNext}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
