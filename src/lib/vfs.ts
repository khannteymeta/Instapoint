export interface UploadResponse {
  id: string;
  bucket_id: string;
  file_id: string;
  file_hash?: string;
  extension: string;
  name: string;
  size: number;
  path: string;
  type: string;
  metadata?: Record<string, unknown>;
  created_at: string;
  url: string;
  cdn_url?: string;
  key: string;
}

export type VFSStoreProvider = "local" | "s3" | "vfs" | "r2" | "ipfs";

export interface UploadRequest {
  bucket_id?: string;
  file: File;
  metadata?: Record<string, unknown>;
  name?: string;
  store?: VFSStoreProvider;
}

export interface VFSClientOptions {
  url: string; // VFS API Upload URL (e.g. https://vfs.example.com/api/upload)
  api_key?: string; // VFS API Key (optional, include in Authorization header: x-api-key)
  api_hash?: string; // VFS API Hash (optional, include in Authorization header: x-api-hash)
  bucket_id?: string; // VFS Bucket ID
}

export class VFSClient {
  constructor(private options: VFSClientOptions) {}

  async upload(request: UploadRequest): Promise<UploadResponse> {
    const formData = new FormData();
    formData.append(
      "bucket_id",
      request.bucket_id || this.options.bucket_id || ""
    );
    formData.append("file", request.file);

    // check if crypto.subtle is available
    if (crypto.subtle) {
      // calulate file hash from file content and convert to hex string
      const fileHash = await crypto.subtle.digest(
        "SHA-256",
        await request.file.arrayBuffer()
      );
      const fileHashHex = Array.from(new Uint8Array(fileHash))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");

      formData.append("file_hash", fileHashHex);
    }

    if (request.metadata) {
      formData.append("metadata", JSON.stringify(request.metadata));
    }

    if (request.name) {
      formData.append("name", request.name);
    }

    if (request.store) {
      formData.append("store", request.store);
    }

    const response = await fetch(this.options.url, {
      method: "POST",
      body: formData,
      headers: {
        "x-api-key": this.options.api_key || "",
        "x-api-hash": this.options.api_hash || "",
        Accept: "application/json",
      },
    });

    const data = await response.json();
    return data as UploadResponse;
  }
}
