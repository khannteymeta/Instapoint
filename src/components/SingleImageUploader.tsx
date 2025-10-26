import { useCallback, useEffect, useRef, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Crop, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { FileWithPreview } from "./ImageUploader/types";
import ImgCropper, { ImgCropperProps } from "./ImgCropper";
import { Dialog, DialogContent } from "./ui/dialog";
import { Trans } from "./translator";

interface SingleImageUploaderProps {
  onImageChange: (file: FileWithPreview | null) => void;
  initialImage?: FileWithPreview;
  className?: string;
  isAvatar?: boolean; // avatar is a circular image

  image?: FileWithPreview;

  imgCropperProps?: Partial<ImgCropperProps>;
}

export default function SingleImageUploader({
  onImageChange,
  initialImage,
  className = "",
  isAvatar = false,
  image: pImage,
  imgCropperProps,
}: SingleImageUploaderProps) {
  const [image, setImage] = useState<FileWithPreview | null>(() => {
    return initialImage
      ? {
          ...initialImage,
          original: initialImage.original || initialImage.preview,
        }
      : null;
  });
  const renderCount = useRef(0);
  useEffect(() => {
    if (renderCount.current <= 10) {
      renderCount.current++;
      const imageToSet = pImage ?? initialImage;

      if (imageToSet) {
        imageToSet.original = imageToSet.original || imageToSet.preview;
      }

      setImage(imageToSet ?? null);
    }
  }, [pImage]);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];
        const imageUrl = URL.createObjectURL(file);
        // console.log(file, `hello`)
        const image = Object.assign(
          { file },
          {
            preview: imageUrl,
            isUploaded: false,
            original: imageUrl,
          }
        );
        setImage(image);
        onImageChange(image);
      }
    },
    [onImageChange]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".jpeg", ".jpg", ".png", ".gif"],
    },
    maxFiles: 1,
    multiple: false,
  });

  const removeImage = () => {
    setImage(null);
    onImageChange(null);
  };

  const [cropOpen, setCropOpen] = useState(false);
  const currentCroppedRef = useRef<FileWithPreview | null>(null);
  const cropPropsRef = useRef<
    Pick<ImgCropperProps, "initialCrop" | "initialZoom">
  >({
    initialCrop: { x: 0, y: 0 },
    initialZoom: 1,
  });

  const renderImageCrop = () => {
    return (
      <Dialog
        open={cropOpen}
        onOpenChange={(open) => {
          setCropOpen(false);

          if (!open && currentCroppedRef.current) {
            setImage({
              ...currentCroppedRef.current,
              preview: currentCroppedRef.current.preview,
              original: image?.original,
            });
            onImageChange(currentCroppedRef.current);
            currentCroppedRef.current = null;
          }
        }}
      >
        <DialogContent className="w-full max-w-2xl h-full max-h-[70vh]">
          {cropOpen && (
            <ImgCropper
              // image={image?.original!}
              image={image?.original || image?.preview || ""}
              {...imgCropperProps}
              onCropComplete={({
                croppedArea,
                zoom,
                croppedImage,
                croppedBlob,
              }) => {
                const file = new File(
                  [croppedBlob],
                  image?.file?.name || new Date().valueOf() + `.png`,
                  {
                    type: "image/png",
                  }
                );

                currentCroppedRef.current = {
                  preview: croppedImage,
                  file,
                };

                cropPropsRef.current = {
                  initialCrop: croppedArea,
                  initialZoom: zoom,
                };
              }}
              {...cropPropsRef.current}
            />
          )}
        </DialogContent>
      </Dialog>
    );
  };

  return (
    <>
      {renderImageCrop()}
      <div className={`w-full max-w-sm mx-auto ${className}`}>
        <div
          {...getRootProps()}
          className={cn(
            "text-center cursor-pointer transition-colors rounded-lg",
            isAvatar ? "p-0" : "border-2 border-dashed p-4",
            isDragActive
              ? "border-primary bg-primary/10"
              : "border-input brightness-75 dark:border-gray-400 hover:!border-primary"
          )}
        >
          <input {...getInputProps()} />
          {image ? (
            isAvatar ? (
              <div className="relative w-20 h-20 mx-auto mb-2">
                <img
                  src={image.preview || "/images/image-placeholder.png"}
                  alt="Uploaded image"
                  className="w-20 h-20 object-contain rounded-md"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute -top-1 -right-1 w-5 h-5 p-1 bg-red-500 rounded-full text-white hover:bg-red-600 hover:text-white"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeImage();
                  }}
                >
                  <X className="h-4 w-4" />
                </Button>

                <div
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                >
                  {image.preview && (
                    <Button
                      variant="outline"
                      size="icon"
                      type="button"
                      className="absolute top-3 -right-1 w-6 h-6 mt-2"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCropOpen(true);
                      }}
                    >
                      <Crop className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            ) : (
              <div className="relative">
                <img
                  src={image.preview || "/icon.png"}
                  alt="Uploaded image"
                  className="w-full h-48 object-contain rounded-md"
                />
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                >
                  {image.preview && (
                    <Button
                      variant="outline"
                      size="icon"
                      type="button"
                      className="absolute top-8 right-2 w-6 h-6 mt-2"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCropOpen(true);
                      }}
                    >
                      <Crop className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                <Button
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2 w-6 h-6"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeImage();
                  }}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )
          ) : (
            <div className="flex flex-col items-center justify-center py-4">
              <Upload className="h-10 w-10 text-gray-400 mb-2" />
              <p className="text-sm text-gray-500">
                {isDragActive ? (
                  <Trans>Drop the image here</Trans>
                ) : (
                  <Trans>Drag & drop an image here, or click to select</Trans>
                )}
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
