export interface FileWithPreview {
    id?: string
    file?: File
    preview: string // blob URL when file is dropped, or image URL when file is uploaded

    original?: string // preview props before crop
    isUploaded?: boolean // Flag to indicate if the file has been uploaded
}