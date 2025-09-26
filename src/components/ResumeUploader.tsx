import React, { useState, useCallback } from "react";
import { Upload, FileText, X, Check, AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";

interface ResumeUploaderProps {
  onUploadComplete?: (files: File[]) => void;
  maxFiles?: number;
  acceptedFileTypes?: string[];
}

const ResumeUploader = ({
  onUploadComplete = () => {},
  maxFiles = 10,
  acceptedFileTypes = [".pdf", ".docx", ".txt", ".csv"],
}: ResumeUploaderProps) => {
  const [files, setFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<{
    [key: string]: number;
  }>({});
  const [uploadStatus, setUploadStatus] = useState<{
    [key: string]: "pending" | "success" | "error";
  }>({});
  const [error, setError] = useState<string | null>(null);

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const validateFile = (file: File): boolean => {
    // Check file type
    const fileExtension = `.${file.name.split(".").pop()?.toLowerCase()}`;
    if (!acceptedFileTypes.includes(fileExtension)) {
      setError(
        `File type ${fileExtension} is not supported. Please upload ${acceptedFileTypes.join(", ")} files.`,
      );
      return false;
    }

    // Check file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      setError("File size exceeds 10MB limit.");
      return false;
    }

    return true;
  };

  const processFiles = (newFiles: FileList | null) => {
    if (!newFiles) return;

    setError(null);

    const validFiles: File[] = [];

    Array.from(newFiles).forEach((file) => {
      if (validateFile(file)) {
        validFiles.push(file);
      }
    });

    if (files.length + validFiles.length > maxFiles) {
      setError(`You can only upload a maximum of ${maxFiles} files.`);
      return;
    }

    // Add new files to state
    const updatedFiles = [...files, ...validFiles];
    setFiles(updatedFiles);

    // Initialize progress and status for new files
    const newProgress = { ...uploadProgress };
    const newStatus = { ...uploadStatus };

    validFiles.forEach((file) => {
      newProgress[file.name] = 0;
      newStatus[file.name] = "pending";
    });

    setUploadProgress(newProgress);
    setUploadStatus(newStatus);

    // Simulate upload process for each file
    validFiles.forEach((file) => {
      simulateFileUpload(file);
    });
  };

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);

      processFiles(e.dataTransfer.files);
    },
    [files, uploadProgress, uploadStatus],
  );

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    processFiles(e.target.files);
    // Reset the input value so the same file can be selected again
    e.target.value = "";
  };

  const simulateFileUpload = (file: File) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 10;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);

        // Update status to success after a short delay
        setTimeout(() => {
          setUploadStatus((prev) => ({
            ...prev,
            [file.name]: "success",
          }));

          // Check if all files are uploaded
          const allUploaded = Object.values(uploadStatus).every(
            (status) => status === "success",
          );
          if (allUploaded) {
            onUploadComplete(files);
          }
        }, 500);
      }

      setUploadProgress((prev) => ({
        ...prev,
        [file.name]: progress,
      }));
    }, 200);
  };

  const removeFile = (fileName: string) => {
    setFiles(files.filter((file) => file.name !== fileName));

    // Remove from progress and status
    const newProgress = { ...uploadProgress };
    const newStatus = { ...uploadStatus };
    delete newProgress[fileName];
    delete newStatus[fileName];

    setUploadProgress(newProgress);
    setUploadStatus(newStatus);
  };

  const getFileIcon = (fileName: string) => {
    const extension = fileName.split(".").pop()?.toLowerCase();
    switch (extension) {
      case "pdf":
        return <Badge variant="secondary">PDF</Badge>;
      case "docx":
      case "doc":
        return <Badge variant="secondary">DOCX</Badge>;
      case "txt":
        return <Badge variant="secondary">TXT</Badge>;
      case "csv":
        return <Badge variant="secondary">CSV</Badge>;
      default:
        return <Badge variant="secondary">FILE</Badge>;
    }
  };

  const getStatusIcon = (status: "pending" | "success" | "error") => {
    switch (status) {
      case "success":
        return <Check className="h-4 w-4 text-green-500" />;
      case "error":
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return null;
    }
  };

  return (
    <Card className="bg-white w-full">
      <CardContent className="p-6">
        <div className="flex flex-col gap-4">
          <div
            className={`border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center gap-4 transition-colors ${isDragging ? "border-primary bg-primary/5" : "border-gray-300"}`}
            onDragEnter={handleDragEnter}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="rounded-full bg-primary/10 p-3">
              <Upload className="h-6 w-6 text-primary" />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium">
                Drag and drop resume files here
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Supports {acceptedFileTypes.join(", ")} files up to 10MB
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => document.getElementById("file-upload")?.click()}
              >
                <FileText className="h-4 w-4 mr-2" />
                Select Files
              </Button>
              <input
                id="file-upload"
                type="file"
                multiple
                accept={acceptedFileTypes.join(",")}
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {files.length > 0 && (
            <div className="mt-4">
              <h3 className="text-sm font-medium mb-2">
                Uploaded Files ({files.length}/{maxFiles})
              </h3>
              <div className="space-y-2">
                {files.map((file) => (
                  <div
                    key={file.name}
                    className="flex items-center justify-between bg-gray-50 p-2 rounded-md"
                  >
                    <div className="flex items-center gap-2">
                      {getFileIcon(file.name)}
                      <span className="text-sm truncate max-w-[200px]">
                        {file.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-32">
                        {uploadStatus[file.name] !== "success" ? (
                          <Progress
                            value={uploadProgress[file.name] || 0}
                            className="h-2"
                          />
                        ) : (
                          <div className="flex items-center gap-1">
                            <span className="text-xs text-green-600">
                              Processed
                            </span>
                            {getStatusIcon(uploadStatus[file.name])}
                          </div>
                        )}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0"
                        onClick={() => removeFile(file.name)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default ResumeUploader;
