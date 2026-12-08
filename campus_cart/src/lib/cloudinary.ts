import { v2 as cloudinary, type UploadApiResponse } from "cloudinary";
import { mkdir, unlink, writeFile } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import { env } from "@/lib/env";

const LOCAL_UPLOAD_DIR = path.join(process.cwd(), "data", "uploads");

const isConfigured = Boolean(
  env.CLOUDINARY_CLOUD_NAME &&
  env.CLOUDINARY_API_KEY &&
  env.CLOUDINARY_API_SECRET
);

if (isConfigured) {
  cloudinary.config({
    cloud_name: env.CLOUDINARY_CLOUD_NAME,
    api_key: env.CLOUDINARY_API_KEY,
    api_secret: env.CLOUDINARY_API_SECRET,
    secure: true,
  });
}

export interface UploadResult {
  url: string;
  publicId: string;
  width: number;
  height: number;
  format: string;
}

/**
 * Uploads an image buffer directly to Cloudinary using upload_stream.
 */
export async function uploadToCloudinary(
  buffer: Buffer,
  options: {
    folder?: string;
    publicId?: string;
    resourceType?: "image" | "raw" | "auto";
  } = {}
): Promise<UploadResult> {
  const folder = options.folder ?? "campuscart/listings";

  if (!isConfigured) {
    // Save locally under data/uploads and serve via /api/uploads/[filename]
    // so user-uploaded laptop photos persist and render without Cloudinary credentials.
    await mkdir(LOCAL_UPLOAD_DIR, { recursive: true });
    const fileName = `upload_${Date.now()}_${randomUUID().slice(0, 8)}.webp`;
    await writeFile(path.join(LOCAL_UPLOAD_DIR, fileName), buffer);

    return {
      url: `/api/uploads/${fileName}`,
      publicId: `local:${fileName}`,
      width: 1200,
      height: 800,
      format: "webp",
    };
  }

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        public_id: options.publicId,
        resource_type: options.resourceType ?? "image",
      },
      (error, result?: UploadApiResponse) => {
        if (error || !result) {
          return reject(error || new Error("Cloudinary upload failed with empty result"));
        }
        resolve({
          url: result.secure_url || result.url,
          publicId: result.public_id,
          width: result.width,
          height: result.height,
          format: result.format,
        });
      }
    );

    uploadStream.end(buffer);
  });
}

/**
 * Deletes an image from Cloudinary by its publicId.
 */
export async function deleteFromCloudinary(publicId?: string): Promise<boolean> {
  if (!publicId || publicId.startsWith("mock_") || publicId.includes("/mock_")) {
    return true;
  }

  if (publicId.startsWith("local:")) {
    try {
      const safeName = path.basename(publicId.slice("local:".length));
      if (safeName) {
        await unlink(path.join(LOCAL_UPLOAD_DIR, safeName));
      }
      return true;
    } catch (error) {
      const isNotFound =
        error instanceof Error &&
        "code" in error &&
        (error as NodeJS.ErrnoException).code === "ENOENT";
      return isNotFound;
    }
  }

  if (!isConfigured) {
    return true;
  }

  try {
    const result = await cloudinary.uploader.destroy(publicId, {
      invalidate: true,
    });
    return result.result === "ok";
  } catch (error) {
    console.error(`Failed to delete Cloudinary asset (${publicId}):`, error);
    return false;
  }
}

export { cloudinary };

