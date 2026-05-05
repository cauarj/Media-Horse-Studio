"use client";

import { useRef, useState } from "react";
import {
  MAX_IMAGE_SIZE_BYTES,
  MAX_IMAGE_SIZE_MB,
} from "@/lib/media-options";

type Props = {
  onUpload: (input: { file_path: string; original_filename: string }) => boolean;
};

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

export function MediaUpload({ onUpload }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [messageTone, setMessageTone] = useState<"info" | "error">("info");

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setIsUploading(true);
    setMessage(null);

    let successCount = 0;
    let rejected: string[] = [];

    for (const file of Array.from(files)) {
      if (!file.type.startsWith("image/")) {
        rejected.push(`${file.name} (not an image)`);
        continue;
      }
      if (file.size > MAX_IMAGE_SIZE_BYTES) {
        rejected.push(
          `${file.name} (over ${MAX_IMAGE_SIZE_MB} MB local storage limit)`
        );
        continue;
      }

      try {
        const dataUrl = await readFileAsDataUrl(file);
        const ok = onUpload({
          file_path: dataUrl,
          original_filename: file.name,
        });
        if (ok) {
          successCount++;
        } else {
          rejected.push(`${file.name} (storage rejected)`);
          break;
        }
      } catch {
        rejected.push(`${file.name} (read error)`);
      }
    }

    if (rejected.length > 0) {
      setMessageTone("error");
      setMessage(
        `${successCount} uploaded · ${rejected.length} rejected: ${rejected.join(", ")}`
      );
    } else if (successCount > 0) {
      setMessageTone("info");
      setMessage(`${successCount} image${successCount > 1 ? "s" : ""} uploaded.`);
    }

    setIsUploading(false);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="editorial-card-padded flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1">
          <span className="editorial-eyebrow">Upload images</span>
          <span className="text-sm text-editorial">
            Manual upload only · Max {MAX_IMAGE_SIZE_MB} MB per file · No
            Instagram scraping
          </span>
        </div>

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={isUploading}
          className="rounded-sm border border-gold bg-gold/10 px-5 py-2.5 text-sm font-light text-gold hover:bg-gold/20 hover:text-bone disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          {isUploading ? "Uploading..." : "+ Choose images"}
        </button>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {message ? (
        <div
          className={[
            "rounded-sm border px-4 py-3 text-sm",
            messageTone === "error"
              ? "border-red-500/30 bg-red-900/10 text-red-200"
              : "border-racing/40 bg-racing/10 text-racing",
          ].join(" ")}
        >
          {message}
        </div>
      ) : null}
    </div>
  );
}
