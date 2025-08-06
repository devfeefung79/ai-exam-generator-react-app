import { cn } from "@/lib/utils";
import { FileText, Upload, X } from "lucide-react";
import { useCallback, useState } from "react";

interface UploadZoneProps {
    onFileUpload: (file: File | null) => void;
    uploadedFile: File | null;
}

const UploadZone = ({ onFileUpload, uploadedFile }: UploadZoneProps) => {
    const [isDragOver, setIsDragOver] = useState(false);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);
    }, []);

    const handleDrop = useCallback(
        (e: React.DragEvent) => {
            e.preventDefault();
            setIsDragOver(false);

            const files = e.dataTransfer.files;
            if (files.length > 0) {
                const file = files[0];
                if (isValidFileType(file)) {
                    onFileUpload(file);
                }
            }
        },
        [onFileUpload]
    );

    const handleFileSelect = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            console.log("File selected:", e.target.files);
            const files = e.target.files;
            if (files && files.length > 0) {
                const file = files[0];
                if (isValidFileType(file)) {
                    onFileUpload(file);
                }
            }
        },
        [onFileUpload]
    );

    const isValidFileType = (file: File) => {
        const validTypes = [
            "application/pdf",
            "text/plain",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ];
        return validTypes.includes(file.type);
    };

    const removeFile = () => {
        onFileUpload(null);
    };

    const formatFileSize = (bytes: number) => {
        if (bytes === 0) return "0 Bytes";
        const k = 1024;
        const sizes = ["Bytes", "KB", "MB"];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
    };

    if (uploadedFile) {
        return (
            <div className='border-2 border-green-100 bg-green-50 rounded-lg p-4 font-urbanist'>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-3'>
                        <FileText className='h-8 w-8 text-green-600' />
                        <div>
                            <p className='font-medium text-green-900'>
                                {uploadedFile.name}
                            </p>
                            <p className='text-sm text-green-600'>
                                {formatFileSize(uploadedFile.size)}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={removeFile}
                        className='p-1 hover:bg-green-200 rounded-full transition-colors'
                    >
                        <X className='h-5 w-5 text-green-600' />
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div
            className={cn(
                "border-2 border-dashed border-gray-300 rounded-lg p-8 text-center transition-all duration-200 font-urbanist",
                isDragOver && "border-violet-200 bg-violet-50",
                "hover:border-violet-200 hover:bg-violet-50"
            )}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            <div className='mt-4'>
                <p className='text-lg font-medium text-gray-800'>
                    Drop your exam guide here
                </p>
                <p className='text-sm text-gray-500 mt-1'>
                    Supports PDF, DOC, DOCX, and TXT files
                </p>
                <label className='mt-4 inline-flex items-center px-4 py-2 border-1 border-violet-200 text-violet-400 hover:text-violet-500 bg-violet-50 hover:bg-violet-200 rounded-md cursor-pointer transition-colors'>
                    <Upload className='h-4 w-4 mr-2' />
                    Choose File
                    <input
                        type='file'
                        accept='.pdf,.doc,.docx,.txt'
                        onChange={handleFileSelect}
                        className='hidden'
                    />
                </label>
            </div>
        </div>
    );
};

export default UploadZone;
