'use client';

export default function GlobalError({reset}: {error: Error; reset: () => void}) {
  return (
    <html>
      <body className="min-h-screen flex items-center justify-center bg-white px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900">Something went wrong</h1>
          <p className="mt-2 text-slate-600">Please try again.</p>
          <button
            onClick={() => reset()}
            className="mt-6 bg-church-primary text-white px-6 py-3 rounded-full font-semibold"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}