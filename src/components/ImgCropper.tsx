import { useState } from 'react';

import Cropper, { Area, Point, CropperProps } from 'react-easy-crop';
import { Slider } from './ui/slider';
import { NEXTIMG_URL } from '@/app.config';

const createImage = (url: string): Promise<HTMLImageElement> =>
    new Promise((resolve, reject) => {
        const image = new Image();
        image.crossOrigin = 'anonymous';
        image.src = `${url}`;
        // image.src = url
        image.onload = () => resolve(image);
        image.onerror = (error) => reject(error);
    });

export const getCroppedImg = async (
    imageSrc: string,
    pixelCrop: Area
): Promise<string> => {
    // console.log(`1`)
    const image = await createImage(imageSrc);
    // console.log(`2`)
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    if (!ctx) throw new Error('Failed to get canvas context');

    canvas.width = pixelCrop.width;
    canvas.height = pixelCrop.height;

    ctx.drawImage(
        image,
        pixelCrop.x,
        pixelCrop.y,
        pixelCrop.width,
        pixelCrop.height,
        0,
        0,
        pixelCrop.width,
        pixelCrop.height
    );

    return new Promise((resolve) => {
        canvas.toBlob((blob) => {
            if (!blob) {
                throw new Error('Canvas is empty');
            }
            const fileUrl = URL.createObjectURL(blob);
            resolve(fileUrl);
        }, 'image/png');
    });
};

export interface ImgCropperProps
    extends Partial<Omit<CropperProps, 'onCropComplete'>> {
    image: string;
    onCropComplete?: (args: {
        croppedArea: Area;
        croppedAreaPixels: Area;
        croppedImage: string;
        croppedBlob: Blob;
        zoom: number;
    }) => void;
    initialCrop?: Point;
    initialZoom?: number;
}

const ImgCropper = (props: ImgCropperProps) => {
    const { initialCrop, initialZoom, ...rest } = props;
    const [crop, setCrop] = useState<Point>(initialCrop || { x: 0, y: 0 });
    const [zoom, setZoom] = useState(initialZoom || 1);
    const image = `${props.image}`;
    // const image = `https://fastly.picsum.photos/id/1/5000/3333.jpg?hmac=Asv2DU3rA_5D1xSe22xZK47WEAN0wjWeFOhzd13ujW4`

    let cropperImage: string = image;
    const isUrl =
        image && (image.startsWith('https://') || image.startsWith('http://'));
    if (isUrl) {
        cropperImage = `${NEXTIMG_URL}/image/${image}`;
    }
    const onCropComplete = async (
        croppedArea: Area,
        croppedAreaPixels: Area
    ) => {
        if (!image) return;

        const croppedImage = await getCroppedImg(
            cropperImage,
            croppedAreaPixels
        );
        const response = await fetch(croppedImage);
        const blob = await response.blob();
        props.onCropComplete?.({
            croppedArea,
            croppedAreaPixels,
            croppedImage,
            croppedBlob: blob,
            zoom,
        });
    };

    // console.log({ cropperImage, isUrl, image })

    return (
        <div className="flex flex-col">
            <div className="relative h-full">
                <Cropper
                    {...rest}
                    // image="https://img.huffingtonpost.com/asset/5ab4d4ac2000007d06eb2c56.jpeg?cache=sih0jwle4e&ops=1910_1000"
                    image={cropperImage}
                    crop={crop}
                    zoom={zoom}
                    onCropChange={setCrop}
                    onCropComplete={onCropComplete}
                    onZoomChange={setZoom}
                />
            </div>
            <div className="mt-5 flex items-center w-full">
                <Slider
                    value={[zoom]}
                    min={1}
                    max={3}
                    step={0.1}
                    aria-labelledby="Zoom"
                    onValueChange={(value) => {
                        setZoom(Number(value));
                    }}
                />
            </div>
        </div>
    );
};

export default ImgCropper;
