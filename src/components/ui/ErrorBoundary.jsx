import React from 'react';
import { ExclamationTriangleIcon, ArrowPathIcon, BugAntIcon, ClockIcon } from '@heroicons/react/24/outline';

// Error logging service
const logErrorToService = (error, errorInfo, context = {}) => {
  const errorData = {
    message: error.message,
    stack: error.stack,
    componentStack: errorInfo.componentStack,
    timestamp: new Date().toISOString(),
    userAgent: navigator.userAgent,
    url: window.location.href,
    context
  };

  console.error('Error logged:', errorData);
  
  // In production, send to error monitoring service
  if (process.env.NODE_ENV === 'production') {
    // Example: Sentry, LogRocket, etc.
    // Sentry.captureException(error, { contexts: { errorInfo: errorData } });
  }
};

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { 
      hasError: false, 
      error: null, 
      errorInfo: null,
      errorId: null,
      retryCount: 0,
      lastRetry: null
    };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI
    return { 
      hasError: true,
      errorId: Math.random().toString(36).substr(2, 9)
    };
  }

  componentDidCatch(error, errorInfo) {
    const errorId = Math.random().toString(36).substr(2, 9);
    
    this.setState({
      error: error,
      errorInfo: errorInfo,
      errorId: errorId
    });

    // Log error with context
    logErrorToService(error, errorInfo, {
      errorId: errorId,
      props: this.props,
      retryCount: this.state.retryCount,
      fallbackComponent: this.props.fallback ? 'custom' : 'default'
    });
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.href = '/';
  };

  handleRetry = () => {
    const now = Date.now();
    const timeSinceLastRetry = now - (this.state.lastRetry || 0);
    
    // Prevent rapid retries (min 1 second between retries)
    if (timeSinceLastRetry < 1000) {
      return;
    }

    this.setState(prevState => ({
      hasError: false,
      error: null,
      errorInfo: null,
      retryCount: prevState.retryCount + 1,
      lastRetry: now
    }));
  };

  getErrorType = (error) => {
    if (error?.name === 'ChunkLoadError') return 'chunk';
    if (error?.message?.includes('Loading chunk')) return 'chunk';
    if (error?.name === 'TypeError') return 'type';
    if (!navigator.onLine) return 'network';
    return 'unknown';
  };

  getErrorMessage = (errorType) => {
    const messages = {
      chunk: 'Failed to load application resources. This might be due to a network issue or an app update.',
      network: 'Network connection lost. Please check your internet connection.',
      type: 'A coding error occurred. Our team has been notified.',
      unknown: 'An unexpected error occurred. Our team has been notified.'
    };
    return messages[errorType] || messages.unknown;
  };

  render() {
    if (this.state.hasError) {
      // Use custom fallback component if provided
      if (this.props.fallback) {
        return React.createElement(this.props.fallback, {
          error: this.state.error,
          errorInfo: this.state.errorInfo,
          retry: this.handleRetry,
          resetErrorBoundary: this.handleRetry
        });
      }

      const errorType = this.getErrorType(this.state.error);
      const errorMessage = this.getErrorMessage(errorType);
      const canRetry = this.state.retryCount < 3 && errorType !== 'type';
      
      // Custom error UI
      return (
        <div className="min-h-screen bg-gradient-to-br from-teal-900 via-teal-800 to-teal-700 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-lg shadow-2xl p-6 text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 dark:bg-red-900/20 mb-4">
              {errorType === 'chunk' ? (
                <ClockIcon className="h-6 w-6 text-orange-600 dark:text-orange-400" />
              ) : errorType === 'network' ? (
                <ExclamationTriangleIcon className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
              ) : (
                <BugAntIcon className="h-6 w-6 text-red-600 dark:text-red-400" />
              )}
            </div>
            
            <h1 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {errorType === 'network' ? 'Connection Lost' : 'Oops! Something went wrong'}
            </h1>
            
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {errorMessage}
            </p>

            {this.state.errorId && (
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 font-mono">
                Error ID: {this.state.errorId}
              </p>
            )}

            {this.state.retryCount > 0 && (
              <p className="text-xs text-yellow-600 dark:text-yellow-400 mb-4">
                Retry attempts: {this.state.retryCount}/3
              </p>
            )}

            {process.env.NODE_ENV === 'development' && this.state.error && (
              <details className="mb-6 text-left">
                <summary className="cursor-pointer text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                  Error Details (Development)
                </summary>
                <div className="mt-2 p-3 bg-red-50 dark:bg-red-900/20 rounded border text-xs text-red-800 dark:text-red-200 overflow-auto">
                  <pre className="whitespace-pre-wrap">
                    {this.state.error.toString()}
                    {this.state.errorInfo.componentStack}
                  </pre>
                </div>
              </details>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              {canRetry && (
                <button
                  onClick={this.handleRetry}
                  className="flex-1 flex items-center justify-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md transition-colors duration-200"
                >
                  <ArrowPathIcon className="h-4 w-4 mr-2" />
                  Try Again
                </button>
              )}
              
              <button
                onClick={this.handleReload}
                className="flex-1 flex items-center justify-center px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-md transition-colors duration-200"
              >
                <ArrowPathIcon className="h-4 w-4 mr-2" />
                Reload Page
              </button>
              
              <button
                onClick={this.handleGoHome}
                className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-white rounded-md transition-colors duration-200"
              >
                Go Home
              </button>
            </div>

            <p className="text-xs text-gray-500 dark:text-gray-400 mt-4">
              If the problem persists, please contact our support team.
            </p>
          </div>
        </div>
      );
    }

    // Render children if there's no error
    return this.props.children;
  }
}

export default ErrorBoundary;