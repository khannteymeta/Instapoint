import { useCallback, useEffect, useMemo, useState } from 'react'
import { useDropzone, FileRejection } from 'react-dropzone'
import { UploadCloud, AlertCircle } from 'lucide-react'
import Item from './item'
import {
    closestCenter,
    DndContext,
    DragEndEvent,
    DragStartEvent,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
} from '@dnd-kit/core'
import {
    arrayMove,
    horizontalListSortingStrategy,
    SortableContext,
    sortableKeyboardCoordinates,
} from '@dnd-kit/sortable'
import { randomString } from '@/lib/utils'
import { FileWithPreview } from './types'
import { Trans } from '../translator'

interface ImageUploaderProps {
    maxFiles?: number
    maxSize?: number // in bytes
    onFilesChange?: (files: FileWithPreview[]) => void
    initialImages?: FileWithPreview[] // Initial images to display
}

export default function ImageUploader({
    maxFiles = 5,
    maxSize = 5 * 1024 * 1024,
    onFilesChange,
    initialImages = [],
}: ImageUploaderProps) {
    const [files, setFiles] = useState<FileWithPreview[]>([])

    const sortedFiles = useMemo(() => {
        return files.map((item) => {
            return {
                ...item,
                id: item.id ?? randomString(6),
            }
        })
    }, [files])

    const [error, setError] = useState<string | null>(null)

    const [, setActiveId] = useState<string | number | null>()

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        }),
    )

    useEffect(() => {
        if (initialImages.length > 0) {
            setFiles(initialImages)
        }
    }, [initialImages])

    const onDropzone = useCallback(
        (acceptedFiles: File[], fileRejections: FileRejection[]) => {
            setError(null)
            if (fileRejections.length > 0) {
                setError(fileRejections[0].errors[0].message)

                return
            }

            const newFiles = acceptedFiles.map((file) =>
                Object.assign(
                    {
                        file,
                        id: randomString(6),
                    },
                    {
                        preview: URL.createObjectURL(file),
                        isUploaded: false,
                    },
                ),
            )

            if (files.length + newFiles.length > maxFiles) {
                setError(`You can only upload a maximum of ${maxFiles} files.`)

                // toast.error(
                //     `You can only upload a maximum of ${maxFiles} files.`,
                // )
                return
            }

            setFiles((prevFiles) => {
                const updatedFiles = [...prevFiles, ...newFiles].slice(
                    0,
                    maxFiles,
                )

                if (onFilesChange) {
                    onFilesChange(updatedFiles)
                }
                return updatedFiles
            })
            setError(null)
        },
        [maxFiles, onFilesChange],
    )

    const removeFile = (fileToRemove: FileWithPreview) => {
        setError(null)
        setFiles((prevFiles) => {
            const updatedFiles = prevFiles.filter(
                (file) => file.id !== fileToRemove.id,
            )
            if (onFilesChange) {
                onFilesChange(updatedFiles)
            }
            return updatedFiles
        })
    }

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop: onDropzone,
        accept: {
            'image/*': ['.jpeg', '.jpg', '.png', '.gif'],
        },
        maxFiles,
        maxSize,
    })

    function handleDragStart(event: DragStartEvent) {
        const { active } = event

        setActiveId(active.id)
    }

    function handleDragEnd(event: DragEndEvent) {
        const { active, over } = event

        if (active.id !== over?.id) {
            setFiles((items) => {
                const oldIndex = items.findIndex(
                    (item) => item.id === active.id,
                )
                const newIndex = items.findIndex(
                    (item) => item.id === over?.id,
                )

                const updatedItems = arrayMove(items, oldIndex, newIndex)

                if (onFilesChange) {
                    onFilesChange(updatedItems)
                }

                return updatedItems
            })
        }

        setActiveId(null)
    }

    return (
        <div className="w-full max-w-3xl mx-auto p-4">
            <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition-colors ${
                    isDragActive
                        ? 'border-primary bg-primary/10'
                        : 'border-gray-300 hover:border-primary'
                }`}
            >
                <input {...getInputProps()} />
                <div className="flex items-center justify-center space-x-4">
                    <UploadCloud className="h-8 w-8 text-gray-400" />
                    <div>
                        <p className="text-lg font-semibold">
                            {isDragActive
                                ? <Trans>Drop images here</Trans>
                                : <Trans>Drag & drop images</Trans>}
                        </p>
                        <p className="text-sm text-gray-500">
                            <Trans>
                                or <span className="text-primary">browse</span>{' '}
                                to choose files
                            </Trans>
                        </p>
                    </div>
                </div>
            </div>
            <p className="mt-2 text-xs text-gray-400 text-center">
                <Trans>
                    Max {maxFiles} file{maxFiles > 1 ? 's' : ''}, up to{' '}
                    {Math.round(maxSize / (1024 * 1024))}MB each
                </Trans>
            </p>
            {error && (
                <div className="mt-4 flex items-center text-red-500">
                    <AlertCircle className="w-5 h-5 mr-2" />
                    <span>{error}</span>
                </div>
            )}
            {files.length > 0 && (
                <div className="mt-4 grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
                    <DndContext
                        sensors={sensors}
                        collisionDetection={closestCenter}
                        onDragStart={handleDragStart}
                        onDragEnd={handleDragEnd}
                    >
                        <SortableContext
                            items={sortedFiles}
                            strategy={horizontalListSortingStrategy}
                        >
                            {files.map((file) => (
                                <Item
                                    key={file.id}
                                    file={file}
                                    onRemoveClick={() => {
                                        // console.log(`hello`)
                                        removeFile(file)
                                    }}
                                />
                            ))}
                        </SortableContext>
                    </DndContext>
                </div>
            )}
        </div>
    )
}
