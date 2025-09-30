// Error Context for global error state management
import React, { createContext, useContext, useReducer } from 'react';

// Error types
export const ERROR_TYPES = {
  NETWORK: 'network',
  CHUNK: 'chunk',
  RENDER: 'render',
  API: 'api',
  VALIDATION: 'validation',
  PERMISSION: 'permission',
  UNKNOWN: 'unknown'
};

// Error severity levels
export const ERROR_SEVERITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical'
};

// Initial state
const initialState = {
  errors: [],
  globalError: null,
  errorCount: 0,
  lastError: null
};

// Error reducer
const errorReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ERROR':
      return {
        ...state,
        errors: [...state.errors, action.payload].slice(-10), // Keep last 10 errors
        globalError: action.payload.severity === ERROR_SEVERITY.CRITICAL ? action.payload : state.globalError,
        errorCount: state.errorCount + 1,
        lastError: action.payload
      };
    
    case 'CLEAR_ERROR':
      return {
        ...state,
        errors: state.errors.filter(error => error.id !== action.payload),
        globalError: state.globalError?.id === action.payload ? null : state.globalError
      };
    
    case 'CLEAR_ALL_ERRORS':
      return {
        ...initialState,
        errorCount: state.errorCount // Preserve count for analytics
      };
    
    case 'CLEAR_GLOBAL_ERROR':
      return {
        ...state,
        globalError: null
      };
    
    default:
      return state;
  }
};

// Error Context
const ErrorContext = createContext();

// Error Provider
export const ErrorProvider = ({ children }) => {
  const [state, dispatch] = useReducer(errorReducer, initialState);

  const addError = (error) => {
    const errorObj = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      type: error.type || ERROR_TYPES.UNKNOWN,
      severity: error.severity || ERROR_SEVERITY.MEDIUM,
      message: error.message || 'An unknown error occurred',
      details: error.details || {},
      component: error.component,
      stack: error.stack,
      userAgent: navigator.userAgent,
      url: window.location.href,
      userId: error.userId,
      sessionId: error.sessionId
    };

    dispatch({ type: 'ADD_ERROR', payload: errorObj });

    // Auto-clear non-critical errors after 30 seconds
    if (errorObj.severity !== ERROR_SEVERITY.CRITICAL) {
      setTimeout(() => {
        dispatch({ type: 'CLEAR_ERROR', payload: errorObj.id });
      }, 30000);
    }

    return errorObj.id;
  };

  const clearError = (id) => {
    dispatch({ type: 'CLEAR_ERROR', payload: id });
  };

  const clearAllErrors = () => {
    dispatch({ type: 'CLEAR_ALL_ERRORS' });
  };

  const clearGlobalError = () => {
    dispatch({ type: 'CLEAR_GLOBAL_ERROR' });
  };

  const value = {
    ...state,
    addError,
    clearError,
    clearAllErrors,
    clearGlobalError
  };

  return (
    <ErrorContext.Provider value={value}>
      {children}
    </ErrorContext.Provider>
  );
};

// Hook to use error context
export const useError = () => {
  const context = useContext(ErrorContext);
  if (!context) {
    throw new Error('useError must be used within an ErrorProvider');
  }
  return context;
};

// Error utility functions
export const createError = (type, message, details = {}) => {
  return {
    type,
    message,
    details,
    timestamp: new Date().toISOString()
  };
};

export const handleApiError = (error, context = {}) => {
  let errorType = ERROR_TYPES.API;
  let severity = ERROR_SEVERITY.MEDIUM;
  let message = 'API request failed';

  if (error.response) {
    // Server responded with error status
    const status = error.response.status;
    if (status >= 500) {
      severity = ERROR_SEVERITY.HIGH;
      message = 'Server error occurred';
    } else if (status === 401) {
      errorType = ERROR_TYPES.PERMISSION;
      message = 'Authentication required';
    } else if (status === 403) {
      errorType = ERROR_TYPES.PERMISSION;
      message = 'Access denied';
    } else if (status === 404) {
      message = 'Resource not found';
    } else if (status >= 400) {
      errorType = ERROR_TYPES.VALIDATION;
      message = 'Request validation failed';
    }
  } else if (error.request) {
    // Network error
    errorType = ERROR_TYPES.NETWORK;
    message = 'Network connection failed';
  }

  return {
    type: errorType,
    severity,
    message,
    details: {
      url: error.config?.url,
      method: error.config?.method,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      ...context
    },
    stack: error.stack
  };
};

export const handleChunkError = (error) => {
  return {
    type: ERROR_TYPES.CHUNK,
    severity: ERROR_SEVERITY.MEDIUM,
    message: 'Failed to load application resources',
    details: {
      chunkName: error.message.match(/chunk (\w+)/)?.[1],
      reason: 'Code splitting failure'
    },
    stack: error.stack
  };
};

export const withErrorHandling = (Component, errorBoundaryProps = {}) => {
  return function ErrorHandledComponent(props) {
    return React.createElement(ErrorBoundary, errorBoundaryProps, 
      React.createElement(Component, props)
    );
  };
};

// Hook for handling async errors
export const useAsyncError = () => {
  const { addError } = useError();
  
  return (error, context = {}) => {
    if (error instanceof Error) {
      addError({
        type: ERROR_TYPES.UNKNOWN,
        severity: ERROR_SEVERITY.MEDIUM,
        message: error.message,
        stack: error.stack,
        details: context
      });
    } else {
      addError({
        type: ERROR_TYPES.UNKNOWN,
        severity: ERROR_SEVERITY.MEDIUM,
        message: String(error),
        details: context
      });
    }
  };
};

// Development error helpers
export const logError = (error, context = {}) => {
  if (process.env.NODE_ENV === 'development') {
    console.group('🐛 Error Details');
    console.error('Error:', error);
    console.info('Context:', context);
    console.info('Stack:', error?.stack);
    console.groupEnd();
  }
};

export const reportError = async (error, context = {}) => {
  // In production, send to error monitoring service
  if (process.env.NODE_ENV === 'production') {
    try {
      // Example: Send to monitoring service
      // await fetch('/api/errors', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ error, context })
      // });
    } catch (reportingError) {
      console.error('Failed to report error:', reportingError);
    }
  } else {
    logError(error, context);
  }
};