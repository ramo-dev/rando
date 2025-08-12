"use client";

export default function ErrorPage({ message }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      <svg
        className="w-16 h-16 text-red-600 mb-6"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 9v3m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <h1 className="text-3xl font-bold text-red-700 mb-4">Something went wrong</h1>
      <p className="text-gray-700 max-w-md text-center">
        {message ?? "Please try refreshing the page or come back later."}
      </p>
    </div>
  );
}
