interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  color?: "white" | "green" | "gray";
  className?: string;
}

export default function LoadingSpinner({
  size = "md",
  color = "white",
  className = "",
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "w-4 h-4 border-2",
    md: "w-6 h-6 border-2",
    lg: "w-8 h-8 border-4",
  };

  const colorClasses = {
    white: "border-white/30 border-t-white",
    green: "border-gray-200 border-t-green-600",
    gray: "border-gray-200 border-t-gray-600",
  };

  return (
    <div
      className={`${sizeClasses[size]} ${colorClasses[color]} rounded-full animate-spin ${className}`}
      role="status"
      aria-label="Loading"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
}
