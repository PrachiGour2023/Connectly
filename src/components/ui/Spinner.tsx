export const FullPageSpinner: React.FC<{ label?: string }> = ({ label = 'Loading...' }) => (
    <div
        className="flex min-h-screen items-center justify-center gap-3"
        role="status"
        aria-live="polite"
    >
        {/* the spinner is its own element, so the text doesn't rotate */}
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-gray-300 border-t-gray-900" />
        <span>{label}</span>
    </div>
);