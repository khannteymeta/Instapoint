import { useState } from 'react'
import Image, { ImageProps } from 'next/image'

interface SafeImageProps extends ImageProps {
    _?: unknown // Placeholder for any additional props
}

const SafeImage = ({ src, alt, ...props }: SafeImageProps) => {
    const [hasError, setHasError] = useState(false)

    // const isAllowedDomain = allowedDomains.some((domain) =>
    //     src.toString().includes(domain.hostname),
    // )

    // if (!isAllowedDomain) {
    //     return (
    //         <Image
    //             src="/image-error.png"
    //             alt="Invalid image source"
    //             {...props}
    //         />
    //     )
    // }

    return (
        <>
            <Image
                src={hasError ? '/image-error.png' : src}
                alt={alt || 'Image'}
                onError={() => setHasError(true)}
                {...props}
            />
        </>
    )
}

export default SafeImage
