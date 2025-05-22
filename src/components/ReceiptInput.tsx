
import React from 'react';
import { cn } from '@/lib/utils';

interface ReceiptInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  field: string;
  value: any;
  onChange?: (field: string, value: any) => void;
  multiline?: boolean;
  customClass?: string;
}

const ReceiptInput: React.FC<ReceiptInputProps> = ({ 
  field, 
  value, 
  onChange, 
  className, 
  multiline = false,
  type = 'text',
  readOnly = false,
  customClass,
  ...props
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (onChange) {
      onChange(field, e.target.value);
    }
  };

  const inputClassNames = cn(
    "w-full bg-transparent focus:outline-none focus:ring-1 focus:ring-gray-300 p-1",
    readOnly ? "cursor-default" : "cursor-text",
    customClass,
    className
  );

  if (multiline) {
    return (
      <textarea
        value={value || ''}
        onChange={handleChange}
        className={cn(inputClassNames, "resize-none")}
        rows={3}
        readOnly={readOnly}
        {...props}
      />
    );
  }

  return (
    <input
      type={type}
      value={value || ''}
      onChange={handleChange}
      className={inputClassNames}
      readOnly={readOnly}
      {...props}
    />
  );
};

export default ReceiptInput;
