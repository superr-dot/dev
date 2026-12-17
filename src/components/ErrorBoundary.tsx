import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('Application error boundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-white text-[#0A0B09] flex items-center justify-center p-6">
          <div className="max-w-md border border-[#0A0B09]/15 bg-[#F6F8F4] p-6 space-y-4">
            <h1 className="font-display font-bold text-3xl text-[#0A0B09]">Something went wrong.</h1>
            <p className="text-sm text-neutral-700 leading-relaxed">
              The page hit an unexpected error. Refresh to reload Dev Orbit.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 bg-[#75FF00] text-[#0A0B09] text-sm font-semibold hover:bg-[#64E000] cursor-pointer"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
