// Image Upload Service - Handles file uploads with validation and cloud storage
import api from './api';

// Supported image formats
export const SUPPORTED_FORMATS = ['jpeg', 'jpg', 'png', 'webp', 'gif'];

// Image upload configuration
export const UPLOAD_CONFIG = {
  maxFileSize: 5 * 1024 * 1024, // 5MB
  maxFiles: 10,
  minWidth: 200,
  minHeight: 200,
  maxWidth: 4000,
  maxHeight: 4000,
  quality: 0.85,
  thumbnailSize: 300,
  mediumSize: 800,
  largeSize: 1200
};

// Cloud storage providers
export const STORAGE_PROVIDERS = {
  CLOUDINARY: 'cloudinary',
  AWS_S3: 'aws_s3',
  LOCAL: 'local'
};

class ImageUploadService {
  constructor() {
    this.uploadQueue = [];
    this.isUploading = false;
  }

  // Validate single file
  validateFile(file) {
    const errors = [];

    // Check file type
    const fileExtension = file.name.split('.').pop().toLowerCase();
    if (!SUPPORTED_FORMATS.includes(fileExtension)) {
      errors.push(`Unsupported format. Supported: ${SUPPORTED_FORMATS.join(', ')}`);
    }

    // Check file size
    if (file.size > UPLOAD_CONFIG.maxFileSize) {
      errors.push(`File too large. Maximum size: ${UPLOAD_CONFIG.maxFileSize / (1024 * 1024)}MB`);
    }

    // Check if it's actually an image
    if (!file.type.startsWith('image/')) {
      errors.push('File must be an image');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Validate multiple files
  validateFiles(files) {
    const fileArray = Array.from(files);
    const results = [];
    let totalErrors = [];

    // Check file count
    if (fileArray.length > UPLOAD_CONFIG.maxFiles) {
      totalErrors.push(`Too many files. Maximum: ${UPLOAD_CONFIG.maxFiles}`);
    }

    // Validate each file
    fileArray.forEach((file, index) => {
      const validation = this.validateFile(file);
      results.push({
        file,
        index,
        ...validation
      });
      
      if (!validation.isValid) {
        totalErrors = [...totalErrors, ...validation.errors.map(err => `File ${index + 1}: ${err}`)];
      }
    });

    return {
      isValid: totalErrors.length === 0,
      errors: totalErrors,
      fileResults: results
    };
  }

  // Get image dimensions
  getImageDimensions(file) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve({
          width: img.naturalWidth,
          height: img.naturalHeight,
          aspectRatio: img.naturalWidth / img.naturalHeight
        });
      };
      
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Failed to load image'));
      };
      
      img.src = url;
    });
  }

  // Compress image
  compressImage(file, quality = UPLOAD_CONFIG.quality, maxWidth = UPLOAD_CONFIG.largeSize) {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      img.onload = () => {
        const { width, height } = img;
        
        // Calculate new dimensions
        let newWidth = width;
        let newHeight = height;
        
        if (width > maxWidth) {
          newWidth = maxWidth;
          newHeight = (height * maxWidth) / width;
        }
        
        canvas.width = newWidth;
        canvas.height = newHeight;
        
        // Draw and compress
        ctx.drawImage(img, 0, 0, newWidth, newHeight);
        
        canvas.toBlob(
          (blob) => {
            if (blob) {
              resolve(new File([blob], file.name, {
                type: file.type,
                lastModified: Date.now()
              }));
            } else {
              reject(new Error('Failed to compress image'));
            }
          },
          file.type,
          quality
        );
      };
      
      img.onerror = () => reject(new Error('Failed to load image for compression'));
      img.src = URL.createObjectURL(file);
    });
  }

  // Generate thumbnail
  generateThumbnail(file, size = UPLOAD_CONFIG.thumbnailSize) {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      img.onload = () => {
        const { width, height } = img;
        
        // Calculate square crop dimensions
        const cropSize = Math.min(width, height);
        const startX = (width - cropSize) / 2;
        const startY = (height - cropSize) / 2;
        
        canvas.width = size;
        canvas.height = size;
        
        // Draw cropped and resized image
        ctx.drawImage(
          img,
          startX, startY, cropSize, cropSize,
          0, 0, size, size
        );
        
        canvas.toBlob(
          (blob) => {
            if (blob) {
              resolve(new File([blob], `thumb_${file.name}`, {
                type: file.type,
                lastModified: Date.now()
              }));
            } else {
              reject(new Error('Failed to generate thumbnail'));
            }
          },
          file.type,
          0.8
        );
      };
      
      img.onerror = () => reject(new Error('Failed to load image for thumbnail'));
      img.src = URL.createObjectURL(file);
    });
  }

  // Upload single file
  async uploadFile(file, options = {}) {
    try {
      // Validate file
      const validation = this.validateFile(file);
      if (!validation.isValid) {
        throw new Error(validation.errors.join(', '));
      }

      // Get image dimensions
      const dimensions = await this.getImageDimensions(file);
      
      // Check minimum dimensions
      if (dimensions.width < UPLOAD_CONFIG.minWidth || dimensions.height < UPLOAD_CONFIG.minHeight) {
        throw new Error(`Image too small. Minimum: ${UPLOAD_CONFIG.minWidth}x${UPLOAD_CONFIG.minHeight}px`);
      }

      // Compress if needed
      let processedFile = file;
      if (file.size > 1024 * 1024) { // Compress files larger than 1MB
        processedFile = await this.compressImage(file, options.quality);
      }

      // Generate thumbnail
      const thumbnail = await this.generateThumbnail(processedFile);

      // Prepare form data
      const formData = new FormData();
      formData.append('image', processedFile);
      formData.append('thumbnail', thumbnail);
      formData.append('originalName', file.name);
      formData.append('dimensions', JSON.stringify(dimensions));
      
      // Add optional metadata
      if (options.category) formData.append('category', options.category);
      if (options.altText) formData.append('altText', options.altText);
      if (options.description) formData.append('description', options.description);
      if (options.tags) formData.append('tags', JSON.stringify(options.tags));

      // Upload to server
      const response = await api.post('/upload/image', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          if (options.onProgress) {
            options.onProgress(progress);
          }
        }
      });

      return {
        ...response.data,
        originalFile: file,
        processedFile,
        thumbnail,
        dimensions
      };

    } catch (error) {
      throw new Error(error.response?.data?.message || error.message || 'Upload failed');
    }
  }

  // Upload multiple files
  async uploadFiles(files, options = {}) {
    const fileArray = Array.from(files);
    const results = [];
    const errors = [];

    // Validate all files first
    const validation = this.validateFiles(files);
    if (!validation.isValid) {
      throw new Error(validation.errors.join(', '));
    }

    // Upload files sequentially or in parallel
    if (options.sequential) {
      // Sequential upload
      for (let i = 0; i < fileArray.length; i++) {
        try {
          const result = await this.uploadFile(fileArray[i], {
            ...options,
            onProgress: (progress) => {
              if (options.onProgress) {
                options.onProgress(i, progress, fileArray.length);
              }
            }
          });
          results.push(result);
        } catch (error) {
          errors.push({ index: i, file: fileArray[i].name, error: error.message });
        }
      }
    } else {
      // Parallel upload (limited concurrency)
      const concurrency = options.concurrency || 3;
      const chunks = [];
      
      for (let i = 0; i < fileArray.length; i += concurrency) {
        chunks.push(fileArray.slice(i, i + concurrency));
      }

      for (const chunk of chunks) {
        const promises = chunk.map(async (file, index) => {
          try {
            const result = await this.uploadFile(file, options);
            return { success: true, result };
          } catch (error) {
            return { success: false, file: file.name, error: error.message };
          }
        });

        const chunkResults = await Promise.all(promises);
        
        chunkResults.forEach((result) => {
          if (result.success) {
            results.push(result.result);
          } else {
            errors.push(result);
          }
        });
      }
    }

    return {
      results,
      errors,
      successCount: results.length,
      errorCount: errors.length
    };
  }

  // Delete image
  async deleteImage(imageId) {
    try {
      const response = await api.delete(`/upload/image/${imageId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Delete failed');
    }
  }

  // Get image info
  async getImageInfo(imageId) {
    try {
      const response = await api.get(`/upload/image/${imageId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to get image info');
    }
  }

  // Update image metadata
  async updateImageMetadata(imageId, metadata) {
    try {
      const response = await api.put(`/upload/image/${imageId}`, metadata);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Update failed');
    }
  }

  // Get upload progress
  getUploadProgress() {
    return {
      isUploading: this.isUploading,
      queueLength: this.uploadQueue.length
    };
  }

  // Generate image URL with transformations
  generateImageUrl(imageId, transformations = {}) {
    const params = new URLSearchParams();
    
    if (transformations.width) params.append('w', transformations.width);
    if (transformations.height) params.append('h', transformations.height);
    if (transformations.quality) params.append('q', transformations.quality);
    if (transformations.format) params.append('f', transformations.format);
    if (transformations.crop) params.append('c', transformations.crop);
    
    const queryString = params.toString();
    return `/api/images/${imageId}${queryString ? `?${queryString}` : ''}`;
  }

  // Preload images
  preloadImages(imageUrls) {
    return Promise.all(
      imageUrls.map(url => {
        return new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = () => resolve(url);
          img.onerror = () => reject(new Error(`Failed to load ${url}`));
          img.src = url;
        });
      })
    );
  }

  // Get storage usage
  async getStorageUsage() {
    try {
      const response = await api.get('/upload/storage-usage');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to get storage usage');
    }
  }

  // Bulk operations
  async bulkDelete(imageIds) {
    try {
      const response = await api.post('/upload/bulk-delete', { imageIds });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Bulk delete failed');
    }
  }

  async bulkUpdateMetadata(updates) {
    try {
      const response = await api.post('/upload/bulk-update', { updates });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Bulk update failed');
    }
  }
}

export default new ImageUploadService();