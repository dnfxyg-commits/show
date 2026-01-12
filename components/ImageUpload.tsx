
import React, { useState, useCallback } from 'react';
import { Upload, X, CheckCircle, Loader2 } from 'lucide-react';
import { imageAPI } from '../services/api';

interface ImageUploadProps {
    category?: string;
    relatedId?: string;
    onUploadSuccess?: (imageData: any) => void;
    maxSize?: number; // MB
    acceptedFormats?: string[];
}

const ImageUpload: React.FC<ImageUploadProps> = ({
    category = 'general',
    relatedId,
    onUploadSuccess,
    maxSize = 5,
    acceptedFormats = ['image/png', 'image/jpeg', 'image/gif', 'image/webp']
}) => {
    const [isDragging, setIsDragging] = useState(false);
    const [preview, setPreview] = useState<string | null>(null);
    const [fileName, setFileName] = useState<string>('');
    const [uploading, setUploading] = useState(false);
    const [uploadSuccess, setUploadSuccess] = useState(false);
    const [error, setError] = useState<string>('');
    const [uploadProgress, setUploadProgress] = useState(0);

    const handleFile = (file: File) => {
        // 验证文件类型
        if (!acceptedFormats.includes(file.type)) {
            setError(`不支持的文件格式。请上传 ${acceptedFormats.join(', ')} 格式的图片`);
            return;
        }

        // 验证文件大小
        if (file.size > maxSize * 1024 * 1024) {
            setError(`文件大小超过 ${maxSize}MB 限制`);
            return;
        }

        setError('');
        setFileName(file.name);

        // 生成预览
        const reader = new FileReader();
        reader.onload = (e) => {
            setPreview(e.target?.result as string);
        };
        reader.readAsDataURL(file);

        // 上传文件
        uploadFile(file);
    };

    const uploadFile = async (file: File) => {
        setUploading(true);
        setUploadProgress(0);
        setUploadSuccess(false);

        try {
            // 模拟上传进度
            const progressInterval = setInterval(() => {
                setUploadProgress((prev) => {
                    if (prev >= 90) {
                        clearInterval(progressInterval);
                        return prev;
                    }
                    return prev + 10;
                });
            }, 200);

            const result = await imageAPI.upload(file, category, relatedId);

            clearInterval(progressInterval);
            setUploadProgress(100);

            if (result.success) {
                setUploadSuccess(true);
                if (onUploadSuccess) {
                    onUploadSuccess(result.data);
                }
            } else {
                setError(result.error || '上传失败');
                setPreview(null);
                setFileName('');
            }
        } catch (err) {
            setError('上传过程中发生错误');
            setPreview(null);
            setFileName('');
        } finally {
            setUploading(false);
        }
    };

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        const files = e.dataTransfer.files;
        if (files && files[0]) {
            handleFile(files[0]);
        }
    }, []);

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files[0]) {
            handleFile(files[0]);
        }
    };

    const clearPreview = () => {
        setPreview(null);
        setFileName('');
        setUploadSuccess(false);
        setError('');
        setUploadProgress(0);
    };

    return (
        <div className="w-full">
            {/* 上传区域 */}
            {!preview ? (
                <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`
            border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all
            ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-blue-400 hover:bg-slate-50'}
          `}
                >
                    <input
                        type="file"
                        id="file-upload"
                        className="hidden"
                        accept={acceptedFormats.join(',')}
                        onChange={handleFileInput}
                        disabled={uploading}
                    />
                    <label htmlFor="file-upload" className="cursor-pointer">
                        <Upload className={`w-12 h-12 mx-auto mb-4 ${isDragging ? 'text-blue-500' : 'text-slate-400'}`} />
                        <p className="text-slate-700 font-semibold mb-2">
                            {isDragging ? '释放以上传文件' : '点击或拖拽上传图片'}
                        </p>
                        <p className="text-sm text-slate-500">
                            支持 PNG, JPG, GIF, WebP 格式，最大 {maxSize}MB
                        </p>
                    </label>
                </div>
            ) : (
                <div className="relative border border-slate-200 rounded-2xl p-4 bg-slate-50">
                    {/* 预览图片 */}
                    <div className="relative mb-4">
                        <img
                            src={preview}
                            alt="Preview"
                            className="w-full h-64 object-contain rounded-xl bg-white"
                        />
                        {!uploading && !uploadSuccess && (
                            <button
                                onClick={clearPreview}
                                className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>

                    {/* 文件信息 */}
                    <div className="flex items-center justify-between mb-2">
                        <p className="text-sm text-slate-700 truncate">{fileName}</p>
                        {uploadSuccess && (
                            <div className="flex items-center text-green-600">
                                <CheckCircle className="w-4 h-4 mr-1" />
                                <span className="text-sm font-semibold">上传成功</span>
                            </div>
                        )}
                        {uploading && (
                            <div className="flex items-center text-blue-600">
                                <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                                <span className="text-sm font-semibold">{uploadProgress}%</span>
                            </div>
                        )}
                    </div>

                    {/* 上传进度条 */}
                    {uploading && (
                        <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                            <div
                                className="bg-blue-600 h-full transition-all duration-300"
                                style={{ width: `${uploadProgress}%` }}
                            />
                        </div>
                    )}
                </div>
            )}

            {/* 错误提示 */}
            {error && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                    {error}
                </div>
            )}
        </div>
    );
};

export default ImageUpload;
