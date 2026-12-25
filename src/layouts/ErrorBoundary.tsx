import React from "react";

interface State {
    hasError: boolean;
    error: Error | null;
}

interface Props {
    children: React.ReactNode;
    fallback?: React.ReactNode;
    onReset?: () => void;
}

class ErrorBoundary extends React.Component<Props, State> {

    public state: State = {
        hasError: false,
        error: null
    }
    public componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
        console.error("Uncaught error:", error, errorInfo);

    }

    public static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error }
    }

    private handleReset = () => {
        this.setState({ hasError: false, error: null });
        this.props.onReset?.();
    };

    public render() {
        if (this.state.hasError) {
            if (this.props.fallback) {
                return this.props.fallback;
            }

            return (
                <div role="alert" style={{ padding: '2rem', textAlign: 'center' }}>
                    <h2>Something went wrong.</h2>
                    <p>{this.state.error?.message || 'An unexpected error occurred.'}</p>
                    <button onClick={this.handleReset}>Try again</button>
                </div>
            );
        }

        return this.props.children;
    }

}

export default ErrorBoundary;