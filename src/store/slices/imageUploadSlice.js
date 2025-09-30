import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import imageUploadService from '../../services/imageUploadService';

// Async thunks
export const uploadSingleImage = createAsyncThunk(
  'imageUpload/uploadSingle',
  async ({ file, options }, { rejectWithValue }) => {
    try {
      const result = await imageUploadService.uploadFile(file, options);
      return result;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const uploadMultipleImages = createAsyncThunk(
  'imageUpload/uploadMultiple',
  async ({ files, options }, { rejectWithValue, dispatch }) => {
    try {
      const result = await imageUploadService.uploadFiles(files, {
        ...options,
        onProgress: (fileIndex, progress, totalFiles) => {
          dispatch(updateUploadProgress({ fileIndex, progress, totalFiles }));
        }
      });
      return result;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteImage = createAsyncThunk(
  'imageUpload/deleteImage',
  async (imageId, { rejectWithValue }) => {
    try {
      await imageUploadService.deleteImage(imageId);
      return imageId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateImageMetadata = createAsyncThunk(
  'imageUpload/updateMetadata',
  async ({ imageId, metadata }, { rejectWithValue }) => {
    try {
      const result = await imageUploadService.updateImageMetadata(imageId, metadata);
      return { imageId, ...result };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const getImageInfo = createAsyncThunk(
  'imageUpload/getImageInfo',
  async (imageId, { rejectWithValue }) => {
    try {
      const result = await imageUploadService.getImageInfo(imageId);
      return result;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const getStorageUsage = createAsyncThunk(
  'imageUpload/getStorageUsage',
  async (_, { rejectWithValue }) => {
    try {
      const result = await imageUploadService.getStorageUsage();
      return result;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const bulkDeleteImages = createAsyncThunk(
  'imageUpload/bulkDelete',
  async (imageIds, { rejectWithValue }) => {
    try {
      const result = await imageUploadService.bulkDelete(imageIds);
      return { imageIds, ...result };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const bulkUpdateMetadata = createAsyncThunk(
  'imageUpload/bulkUpdateMetadata',
  async (updates, { rejectWithValue }) => {
    try {
      const result = await imageUploadService.bulkUpdateMetadata(updates);
      return result;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  // Upload state
  uploads: {
    single: {
      isUploading: false,
      progress: 0,
      error: null,
      result: null
    },
    multiple: {
      isUploading: false,
      progress: {},
      error: null,
      results: [],
      errors: []
    }
  },
  
  // Image gallery
  images: [],
  selectedImages: [],
  imagesLoading: false,
  imagesError: null,
  
  // Current image being edited
  currentImage: null,
  editingImage: false,
  
  // Storage information
  storageUsage: {
    used: 0,
    total: 0,
    limit: 0,
    count: 0,
    loading: false
  },
  
  // Validation
  validationErrors: [],
  
  // UI state
  showUploadModal: false,
  showGalleryModal: false,
  showImageEditor: false,
  uploadMethod: 'single', // 'single' | 'multiple' | 'url'
  viewMode: 'grid', // 'grid' | 'list'
  sortBy: 'newest', // 'newest' | 'oldest' | 'name' | 'size'
  filterBy: 'all', // 'all' | 'images' | 'thumbnails'
  
  // Drag and drop
  isDragOver: false,
  
  // Bulk operations
  bulkOperations: {
    isDeleting: false,
    isUpdating: false,
    selectedCount: 0
  }
};

const imageUploadSlice = createSlice({
  name: 'imageUpload',
  initialState,
  reducers: {
    // UI actions
    setShowUploadModal: (state, action) => {
      state.showUploadModal = action.payload;
    },
    
    setShowGalleryModal: (state, action) => {
      state.showGalleryModal = action.payload;
    },
    
    setShowImageEditor: (state, action) => {
      state.showImageEditor = action.payload;
    },
    
    setUploadMethod: (state, action) => {
      state.uploadMethod = action.payload;
    },
    
    setViewMode: (state, action) => {
      state.viewMode = action.payload;
    },
    
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    
    setFilterBy: (state, action) => {
      state.filterBy = action.payload;
    },
    
    // Image selection
    selectImage: (state, action) => {
      const imageId = action.payload;
      if (!state.selectedImages.includes(imageId)) {
        state.selectedImages.push(imageId);
      }
    },
    
    deselectImage: (state, action) => {
      const imageId = action.payload;
      state.selectedImages = state.selectedImages.filter(id => id !== imageId);
    },
    
    selectAllImages: (state) => {
      state.selectedImages = state.images.map(img => img.id);
    },
    
    clearSelection: (state) => {
      state.selectedImages = [];
    },
    
    toggleImageSelection: (state, action) => {
      const imageId = action.payload;
      if (state.selectedImages.includes(imageId)) {
        state.selectedImages = state.selectedImages.filter(id => id !== imageId);
      } else {
        state.selectedImages.push(imageId);
      }
    },
    
    // Current image
    setCurrentImage: (state, action) => {
      state.currentImage = action.payload;
    },
    
    clearCurrentImage: (state) => {
      state.currentImage = null;
    },
    
    // Drag and drop
    setIsDragOver: (state, action) => {
      state.isDragOver = action.payload;
    },
    
    // Validation
    setValidationErrors: (state, action) => {
      state.validationErrors = action.payload;
    },
    
    clearValidationErrors: (state) => {
      state.validationErrors = [];
    },
    
    // Progress updates
    updateUploadProgress: (state, action) => {
      const { fileIndex, progress, totalFiles } = action.payload;
      state.uploads.multiple.progress[fileIndex] = progress;
    },
    
    resetUploadProgress: (state) => {
      state.uploads.multiple.progress = {};
    },
    
    // Reset states
    resetSingleUpload: (state) => {
      state.uploads.single = initialState.uploads.single;
    },
    
    resetMultipleUpload: (state) => {
      state.uploads.multiple = initialState.uploads.multiple;
    },
    
    resetUploadStates: (state) => {
      state.uploads = initialState.uploads;
    },
    
    // Add images to gallery
    addImagesToGallery: (state, action) => {
      const newImages = Array.isArray(action.payload) ? action.payload : [action.payload];
      state.images = [...newImages, ...state.images];
    },
    
    removeImageFromGallery: (state, action) => {
      const imageId = action.payload;
      state.images = state.images.filter(img => img.id !== imageId);
      state.selectedImages = state.selectedImages.filter(id => id !== imageId);
    },
    
    updateImageInGallery: (state, action) => {
      const { imageId, updates } = action.payload;
      const index = state.images.findIndex(img => img.id === imageId);
      if (index !== -1) {
        state.images[index] = { ...state.images[index], ...updates };
      }
    }
  },
  
  extraReducers: (builder) => {
    builder
      // Single image upload
      .addCase(uploadSingleImage.pending, (state) => {
        state.uploads.single.isUploading = true;
        state.uploads.single.progress = 0;
        state.uploads.single.error = null;
        state.uploads.single.result = null;
      })
      .addCase(uploadSingleImage.fulfilled, (state, action) => {
        state.uploads.single.isUploading = false;
        state.uploads.single.progress = 100;
        state.uploads.single.result = action.payload;
        state.images.unshift(action.payload);
      })
      .addCase(uploadSingleImage.rejected, (state, action) => {
        state.uploads.single.isUploading = false;
        state.uploads.single.error = action.payload;
      })
      
      // Multiple images upload
      .addCase(uploadMultipleImages.pending, (state) => {
        state.uploads.multiple.isUploading = true;
        state.uploads.multiple.error = null;
        state.uploads.multiple.results = [];
        state.uploads.multiple.errors = [];
        state.uploads.multiple.progress = {};
      })
      .addCase(uploadMultipleImages.fulfilled, (state, action) => {
        state.uploads.multiple.isUploading = false;
        state.uploads.multiple.results = action.payload.results;
        state.uploads.multiple.errors = action.payload.errors;
        
        // Add successful uploads to gallery
        action.payload.results.forEach(result => {
          state.images.unshift(result);
        });
      })
      .addCase(uploadMultipleImages.rejected, (state, action) => {
        state.uploads.multiple.isUploading = false;
        state.uploads.multiple.error = action.payload;
      })
      
      // Delete image
      .addCase(deleteImage.fulfilled, (state, action) => {
        const imageId = action.payload;
        state.images = state.images.filter(img => img.id !== imageId);
        state.selectedImages = state.selectedImages.filter(id => id !== imageId);
        if (state.currentImage?.id === imageId) {
          state.currentImage = null;
        }
      })
      
      // Update metadata
      .addCase(updateImageMetadata.pending, (state) => {
        state.editingImage = true;
      })
      .addCase(updateImageMetadata.fulfilled, (state, action) => {
        state.editingImage = false;
        const { imageId, ...updates } = action.payload;
        const index = state.images.findIndex(img => img.id === imageId);
        if (index !== -1) {
          state.images[index] = { ...state.images[index], ...updates };
        }
        if (state.currentImage?.id === imageId) {
          state.currentImage = { ...state.currentImage, ...updates };
        }
      })
      .addCase(updateImageMetadata.rejected, (state) => {
        state.editingImage = false;
      })
      
      // Get image info
      .addCase(getImageInfo.fulfilled, (state, action) => {
        state.currentImage = action.payload;
      })
      
      // Storage usage
      .addCase(getStorageUsage.pending, (state) => {
        state.storageUsage.loading = true;
      })
      .addCase(getStorageUsage.fulfilled, (state, action) => {
        state.storageUsage = { ...action.payload, loading: false };
      })
      .addCase(getStorageUsage.rejected, (state) => {
        state.storageUsage.loading = false;
      })
      
      // Bulk delete
      .addCase(bulkDeleteImages.pending, (state) => {
        state.bulkOperations.isDeleting = true;
      })
      .addCase(bulkDeleteImages.fulfilled, (state, action) => {
        state.bulkOperations.isDeleting = false;
        const { imageIds } = action.payload;
        state.images = state.images.filter(img => !imageIds.includes(img.id));
        state.selectedImages = [];
      })
      .addCase(bulkDeleteImages.rejected, (state) => {
        state.bulkOperations.isDeleting = false;
      })
      
      // Bulk update
      .addCase(bulkUpdateMetadata.pending, (state) => {
        state.bulkOperations.isUpdating = true;
      })
      .addCase(bulkUpdateMetadata.fulfilled, (state, action) => {
        state.bulkOperations.isUpdating = false;
        // Update images in gallery based on results
        action.payload.forEach(update => {
          const index = state.images.findIndex(img => img.id === update.id);
          if (index !== -1) {
            state.images[index] = { ...state.images[index], ...update };
          }
        });
      })
      .addCase(bulkUpdateMetadata.rejected, (state) => {
        state.bulkOperations.isUpdating = false;
      });
  }
});

export const {
  setShowUploadModal,
  setShowGalleryModal,
  setShowImageEditor,
  setUploadMethod,
  setViewMode,
  setSortBy,
  setFilterBy,
  selectImage,
  deselectImage,
  selectAllImages,
  clearSelection,
  toggleImageSelection,
  setCurrentImage,
  clearCurrentImage,
  setIsDragOver,
  setValidationErrors,
  clearValidationErrors,
  updateUploadProgress,
  resetUploadProgress,
  resetSingleUpload,
  resetMultipleUpload,
  resetUploadStates,
  addImagesToGallery,
  removeImageFromGallery,
  updateImageInGallery
} = imageUploadSlice.actions;

export default imageUploadSlice.reducer;