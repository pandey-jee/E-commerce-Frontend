import React from 'react';
import {
  ExclamationTriangleIcon,
  XCircleIcon,
  InformationCircleIcon,
  CheckCircleIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import { useError, ERROR_SEVERITY } from '../../utils/errorHandling';

const ErrorDisplay = () => {
  const { errors, clearError, clearAllErrors } = useError();

  if (errors.length === 0) return null;

  const getErrorIcon = (severity) => {
    switch (severity) {
      case ERROR_SEVERITY.CRITICAL:
        return <XCircleIcon className="h-5 w-5" />;
      case ERROR_SEVERITY.HIGH:
        return <ExclamationTriangleIcon className="h-5 w-5" />;
      case ERROR_SEVERITY.MEDIUM:
        return <InformationCircleIcon className="h-5 w-5" />;
      case ERROR_SEVERITY.LOW:
        return <CheckCircleIcon className="h-5 w-5" />;
      default:
        return <InformationCircleIcon className="h-5 w-5" />;
    }
  };

  const getErrorStyles = (severity) => {
    const baseStyles = "border rounded-lg p-4 mb-3 flex items-start space-x-3";
    
    switch (severity) {
      case ERROR_SEVERITY.CRITICAL:
        return `${baseStyles} bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200`;
      case ERROR_SEVERITY.HIGH:
        return `${baseStyles} bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800 text-orange-800 dark:text-orange-200`;
      case ERROR_SEVERITY.MEDIUM:
        return `${baseStyles} bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-200`;
      case ERROR_SEVERITY.LOW:
        return `${baseStyles} bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200`;
      default:
        return `${baseStyles} bg-gray-50 dark:bg-gray-900/20 border-gray-200 dark:border-gray-800 text-gray-800 dark:text-gray-200`;
    }
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString();
  };

  return (
    <div className="fixed top-4 right-4 z-50 max-w-md w-full max-h-96 overflow-y-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">
            Error Notifications ({errors.length})
          </h3>
          {errors.length > 1 && (
            <button
              onClick={clearAllErrors}
              className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              Clear All
            </button>
          )}
        </div>

        <div className="space-y-3 max-h-80 overflow-y-auto">
          {errors.map((error) => (
            <div key={error.id} className={getErrorStyles(error.severity)}>
              <div className="flex-shrink-0">
                {getErrorIcon(error.severity)}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-sm">
                      {error.message}
                    </p>
                    
                    {error.component && (
                      <p className="text-xs opacity-75 mt-1">
                        Component: {error.component}
                      </p>
                    )}
                    
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs opacity-75">
                        {formatTimestamp(error.timestamp)}
                      </span>
                      <span className="text-xs px-2 py-1 bg-black/10 dark:bg-white/10 rounded capitalize">
                        {error.type}
                      </span>
                    </div>
                    
                    {process.env.NODE_ENV === 'development' && error.details && (
                      <details className="mt-2">
                        <summary className="text-xs cursor-pointer opacity-75 hover:opacity-100">
                          Debug Info
                        </summary>
                        <pre className="text-xs mt-1 p-2 bg-black/5 dark:bg-white/5 rounded overflow-auto">
                          {JSON.stringify(error.details, null, 2)}
                        </pre>
                      </details>
                    )}
                  </div>
                  
                  <button
                    onClick={() => clearError(error.id)}
                    className="ml-2 flex-shrink-0 opacity-50 hover:opacity-100"
                  >
                    <XMarkIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ErrorDisplay;