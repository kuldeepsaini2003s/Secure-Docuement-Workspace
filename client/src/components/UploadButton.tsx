import { useRef, ReactNode } from "react";

interface UploadButtonProps {
  onFile: (file: File) => void;
  accept?: string;
  disabled?: boolean;
  className?: string;
  title?: string;
  children: ReactNode;
}

const UploadButton = ({
  onFile,
  accept = ".pdf,.csv,.txt",
  disabled,
  className,
  title,
  children,
}: UploadButtonProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (file: File | null) => {
    if (file) onFile(file);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => handleChange(e.target.files?.[0] || null)}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={disabled}
        title={title}
        className={className}
      >
        {children}
      </button>
    </>
  );
};

export default UploadButton;
