"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { forwardRef, useEffect, useState } from "react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { cn } from "~/lib/utils";

interface ImageUploadProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "value" | "onChange" | "type" | "size"
  > {
  value?: File;
  onChange: (file: File | undefined) => void;
  accept?: string;
  maxSize?: number; // in bytes
  previewUrl?: string | null;
  disabled?: boolean;
  className?: string;
  previewClassName?: string;
}

export const ImageUpload = forwardRef<HTMLInputElement, ImageUploadProps>(
  (
    {
      value,
      onChange,
      accept = "image/png,image/jpeg,image/jpg,image/svg+xml",
      maxSize = 2 * 1024 * 1024, // 2MB default
      previewUrl,
      disabled = false,
      className,
      previewClassName,
      ...props
    },
    ref,
  ) => {
    const [preview, setPreview] = useState<string | null>(previewUrl ?? null);

    useEffect(() => {
      if (!value && previewUrl) {
        setPreview(previewUrl);
      }
    }, [previewUrl, value]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];

      if (file) {
        // Create preview
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreview(reader.result as string);
        };
        reader.readAsDataURL(file);
        onChange(file);
      }
    };

    const handleRemove = () => {
      setPreview(previewUrl ?? null);
      onChange(undefined);
      // Reset input value
      const input = (ref as React.RefObject<HTMLInputElement>)?.current;
      if (input) {
        input.value = "";
      }
    };

    const formatFileSize = (bytes: number) => {
      if (bytes === 0) return "0 Bytes";
      const k = 1024;
      const sizes = ["Bytes", "KB", "MB"];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
    };

    const acceptedFormats = accept
      .split(",")
      .map((format) => format.split("/")[1]?.toUpperCase())
      .filter(Boolean)
      .join(", ");

    return (
      <div className={cn("space-y-3", className)}>
        <Input
          ref={ref}
          type="file"
          accept={accept}
          className="text-muted-foreground pt-2"
          onChange={handleFileChange}
          disabled={disabled}
          {...props}
        />

        {preview && (
          <div className="relative inline-block">
            <div
              className={cn(
                "border-border relative h-32 w-32 overflow-hidden rounded-lg border-2",
                previewClassName,
              )}
            >
              <Image
                width={124}
                height={124}
                src={preview}
                alt="Preview"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            {!disabled && preview && preview !== previewUrl && (
              <Button
                type="button"
                variant="destructive"
                size="icon"
                className="absolute -top-2 -right-2 h-6 w-6 rounded-full"
                onClick={handleRemove}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        )}

        <p className="text-muted-foreground text-xs">
          Format: {acceptedFormats}. Max {formatFileSize(maxSize)}.
        </p>
      </div>
    );
  },
);

ImageUpload.displayName = "ImageUpload";
