# Image Upload Management System

A comprehensive image upload and management system built for React applications with Redux state management, featuring drag-and-drop uploads, image processing, gallery management, and cloud storage integration.

## Features

### 🚀 Upload Capabilities
- **Multiple Upload Methods**: Single file, multiple files, and URL-based uploads
- **Drag & Drop Interface**: Intuitive drag-and-drop functionality with visual feedback
- **File Validation**: Format, size, and dimension validation with detailed error messages
- **Progress Tracking**: Real-time upload progress for single and multiple files
- **Batch Processing**: Sequential or parallel processing for multiple files

### 🖼️ Image Processing
- **Automatic Compression**: Configurable quality settings for optimal file sizes
- **Thumbnail Generation**: Automatic thumbnail creation with square cropping
- **Format Support**: JPEG, PNG, WebP, and GIF support
- **Dimension Validation**: Minimum and maximum resolution checks
- **Image Optimization**: Smart compression algorithms to reduce file sizes

### 📁 Gallery Management
- **Grid & List Views**: Flexible viewing options for different use cases
- **Advanced Filtering**: Search by filename, alt text, and tags
- **Bulk Operations**: Select multiple images for batch actions
- **Metadata Editing**: Edit filenames, alt text, titles, descriptions, and tags
- **Image Preview**: Full-screen image viewer with metadata display

### ☁️ Cloud Storage Integration
- **Multiple Providers**: Support for Cloudinary, AWS S3, and local storage
- **Seamless Switching**: Easy configuration between storage providers
- **URL Generation**: Dynamic URL generation with transformation parameters
- **Storage Analytics**: Monitor usage, limits, and performance metrics

### 🎨 User Interface
- **Modern Design**: Clean, responsive interface with dark mode support
- **Accessibility**: Screen reader friendly with proper ARIA labels
- **Mobile Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- **Theme Integration**: Consistent with application theme system

## Components

### ImageUploader
Main upload component with drag-and-drop functionality.

```jsx
import { ImageUploader } from '../components/image';

<ImageUploader
  maxFiles={10}
  acceptedTypes={['image/jpeg', 'image/png', 'image/webp']}
  maxFileSize={5 * 1024 * 1024} // 5MB
  onUploadComplete={(result) => console.log('Upload complete:', result)}
  showModal={true}
/>
```

### ImageGallery
Gallery component for viewing and managing uploaded images.

```jsx
import { ImageGallery } from '../components/image';

<ImageGallery
  images={images}
  selectable={true}
  onImageSelect={(image) => console.log('Image selected:', image)}
  showModal={true}
/>
```

### ImageManager
Combined component with both upload and gallery functionality.

```jsx
import { ImageManager } from '../components/image';

<ImageManager
  mode="full" // 'full' | 'upload-only' | 'gallery-only'
  maxFiles={10}
  acceptedTypes={['image/jpeg', 'image/png', 'image/webp']}
  maxFileSize={5 * 1024 * 1024}
  onImageSelect={(image) => console.log('Image selected:', image)}
  onUploadComplete={(result) => console.log('Upload complete:', result)}
/>
```

## Redux Integration

### State Structure
```javascript
const imageUploadState = {
  uploads: {
    single: { isUploading: false, progress: 0, error: null, result: null },
    multiple: { isUploading: false, progress: {}, error: null, results: [], errors: [] }
  },
  images: [],
  selectedImages: [],
  currentImage: null,
  storageUsage: { used: 0, total: 0, limit: 0, count: 0 },
  // ... UI state and validation
};
```

### Actions
```javascript
import {
  uploadSingleImage,
  uploadMultipleImages,
  deleteImage,
  updateImageMetadata,
  bulkDeleteImages,
  getStorageUsage
} from '../store/slices/imageUploadSlice';

// Upload single image
dispatch(uploadSingleImage({ 
  file, 
  options: { generateThumbnail: true, quality: 0.8 } 
}));

// Upload multiple images
dispatch(uploadMultipleImages({ 
  files, 
  options: { generateThumbnails: true, parallel: true } 
}));

// Delete image
dispatch(deleteImage(imageId));

// Update metadata
dispatch(updateImageMetadata({ imageId, metadata }));
```

## Service Layer

### ImageUploadService
Core service handling all image operations.

```javascript
import imageUploadService from '../services/imageUploadService';

// Upload file
const result = await imageUploadService.uploadFile(file, {
  generateThumbnail: true,
  quality: 0.8,
  maxWidth: 1920,
  maxHeight: 1080
});

// Upload multiple files
const results = await imageUploadService.uploadFiles(files, {
  generateThumbnails: true,
  parallel: true,
  onProgress: (fileIndex, progress, totalFiles) => {
    console.log(`File ${fileIndex + 1}/${totalFiles}: ${progress}%`);
  }
});

// Delete image
await imageUploadService.deleteImage(imageId);

// Update metadata
await imageUploadService.updateImageMetadata(imageId, metadata);
```

## Configuration

### Storage Providers
Configure different storage providers in the service:

```javascript
// Cloudinary configuration
const cloudinaryConfig = {
  cloudName: 'your-cloud-name',
  apiKey: 'your-api-key',
  apiSecret: 'your-api-secret',
  folder: 'uploads'
};

// AWS S3 configuration
const s3Config = {
  region: 'us-west-2',
  bucket: 'your-bucket-name',
  accessKeyId: 'your-access-key',
  secretAccessKey: 'your-secret-key'
};

// Set storage provider
imageUploadService.setStorageProvider('cloudinary', cloudinaryConfig);
```

### File Validation
Customize validation rules:

```javascript
const validationConfig = {
  allowedTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
  maxFileSize: 5 * 1024 * 1024, // 5MB
  maxFiles: 10,
  minWidth: 100,
  minHeight: 100,
  maxWidth: 4000,
  maxHeight: 4000
};
```

## Integration Examples

### Product Management
Integration with admin product management:

```jsx
const ProductManagement = () => {
  const [editingProduct, setEditingProduct] = useState(null);
  
  const handleManageImages = (product) => {
    setEditingProduct(product);
    // Open image manager modal
  };
  
  const handleImageUploadComplete = (uploadedImages) => {
    // Update product with new images
    updateProduct(editingProduct.id, {
      images: [...editingProduct.images, ...uploadedImages.map(img => img.url)]
    });
  };
  
  return (
    <div>
      {/* Product table with image management buttons */}
      <ImageManager
        mode="full"
        onUploadComplete={handleImageUploadComplete}
        onImageSelect={(images) => {
          // Handle image selection for product
        }}
      />
    </div>
  );
};
```

### User Profile
Profile picture upload:

```jsx
const UserProfile = () => {
  const handleProfileImageUpload = (result) => {
    updateUserProfile({
      profileImage: result.url,
      profileThumbnail: result.thumbnailUrl
    });
  };
  
  return (
    <ImageUploader
      mode="upload-only"
      maxFiles={1}
      acceptedTypes={['image/jpeg', 'image/png']}
      onUploadComplete={handleProfileImageUpload}
    />
  );
};
```

## API Endpoints

The system expects the following API endpoints:

```
POST /api/images/upload          # Single file upload
POST /api/images/upload-multiple # Multiple file upload
GET  /api/images                 # List images
GET  /api/images/:id             # Get image details
PUT  /api/images/:id             # Update image metadata
DELETE /api/images/:id           # Delete image
DELETE /api/images/bulk          # Bulk delete images
GET  /api/images/storage-usage   # Get storage usage stats
```

## Performance Optimizations

### Image Compression
- **Smart Quality**: Automatic quality adjustment based on file size
- **Progressive JPEG**: Enable progressive loading for better UX
- **WebP Support**: Modern format for better compression

### Upload Optimization
- **Chunked Upload**: Large file support with resume capability
- **Parallel Processing**: Multiple files uploaded simultaneously
- **Queue Management**: Smart queuing for optimal performance

### Caching
- **Thumbnail Cache**: Cache thumbnails for faster loading
- **Metadata Cache**: Cache image metadata in localStorage
- **CDN Integration**: Automatic CDN URL generation

## Browser Support

- **Modern Browsers**: Chrome 80+, Firefox 75+, Safari 13+, Edge 80+
- **File API**: Full support for modern File API features
- **Drag & Drop**: Native HTML5 drag and drop support
- **Canvas API**: For image processing and thumbnail generation

## Security Features

### File Validation
- **MIME Type Checking**: Verify actual file types, not just extensions
- **File Size Limits**: Prevent oversized uploads
- **Dimension Validation**: Check image dimensions
- **Content Scanning**: Basic malware detection (with backend integration)

### Access Control
- **User Authentication**: Require valid authentication tokens
- **Permission Checks**: Verify user permissions for actions
- **Rate Limiting**: Prevent abuse with upload rate limits
- **CSRF Protection**: Cross-site request forgery protection

## Error Handling

Comprehensive error handling with user-friendly messages:

```javascript
// Validation errors
const validationErrors = [
  'File type not supported. Please use JPEG, PNG, WebP, or GIF.',
  'File too large. Maximum size is 5MB.',
  'Image dimensions too small. Minimum size is 100x100 pixels.'
];

// Upload errors
const uploadErrors = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  QUOTA_EXCEEDED: 'Storage quota exceeded. Please delete some images.',
  INVALID_FILE: 'Invalid file format or corrupted file.'
};
```

## Testing

### Unit Tests
```bash
npm test -- --testPathPattern=imageUpload
```

### Integration Tests
```bash
npm run test:integration -- --grep "image upload"
```

### E2E Tests
```bash
npm run test:e2e -- --spec "cypress/integration/image-upload.spec.js"
```

## Future Enhancements

### Planned Features
- [ ] **Advanced Image Editing**: Crop, rotate, and filter tools
- [ ] **AI-Powered Tagging**: Automatic image tagging using AI
- [ ] **Duplicate Detection**: Identify and manage duplicate images
- [ ] **Backup & Sync**: Automatic backup to multiple storage providers
- [ ] **Image Analytics**: Track image performance and usage stats

### Performance Improvements
- [ ] **WebWorker Processing**: Offload image processing to web workers
- [ ] **Lazy Loading**: Implement virtual scrolling for large galleries
- [ ] **Prefetching**: Smart prefetching of likely-to-be-viewed images
- [ ] **Service Worker**: Offline support with service worker caching

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

For support and questions:
- Create an issue on GitHub
- Email: support@yourapp.com
- Documentation: https://docs.yourapp.com/image-upload