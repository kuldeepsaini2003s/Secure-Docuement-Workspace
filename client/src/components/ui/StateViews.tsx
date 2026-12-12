import { ReactNode } from "react";

const Loading = ({ label = "Loading..." }: { label?: string }) => {
  return (
    <div className="flex items-center justify-center py-16 text-sm text-slate-500">
      {label}
    </div>
  );
};

const Empty = ({ title, description }: { title: string; description?: string }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <p className="text-sm font-medium text-slate-700">{title}</p>
      {description && (
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      )}
    </div>
  );
};

const ErrorView = ({ message }: { message: string }) => {
  return (
    <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
      {message}
    </div>
  );
};

export { Loading, Empty, ErrorView };
