"use client";

interface PageLoaderProps {
  isLoading: boolean;
}

const PageLoader = ({ isLoading }: PageLoaderProps) => {
  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-secondary flex items-center justify-center">
      <div className="flex items-center gap-2">
        {/* Tres círculos con animación bounce escalonada */}
        <div
          className="w-3 h-3 rounded-full bg-primary motion-safe:animate-bounce"
          style={{ animationDelay: "0ms", animationDuration: "600ms" }}
        />
        <div
          className="w-3 h-3 rounded-full bg-primary motion-safe:animate-bounce"
          style={{ animationDelay: "150ms", animationDuration: "600ms" }}
        />
        <div
          className="w-3 h-3 rounded-full bg-primary motion-safe:animate-bounce"
          style={{ animationDelay: "300ms", animationDuration: "600ms" }}
        />
      </div>
    </div>
  );
};

export default PageLoader;
