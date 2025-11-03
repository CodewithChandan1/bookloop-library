import { X } from "lucide-react";
import { useState } from "react";

interface TagInputProps {
  value?: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
}
const TagInput: React.FC<TagInputProps> = ({ value, onChange, placeholder }) => {
  const [input, setInput] = useState<string>('');

  const safeValue = Array.isArray(value) ? value : [];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && input.trim()) {
      e.preventDefault();
      if (!safeValue.includes(input.trim())) {
        onChange([...safeValue, input.trim()]);
      }
      setInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    onChange(safeValue.filter(tag => tag !== tagToRemove));
  };

  return (
    <div className="flex flex-wrap gap-2 p-2 border border-gray-300 rounded-md bg-white min-h-[42px]">
      {safeValue.map((tag, index) => (
        <span key={index} className="flex items-center gap-1 px-3 py-1 bg-gray-200 text-gray-700 rounded text-sm">
          {tag}
          <X size={14} className="cursor-pointer hover:text-red-500" onClick={() => removeTag(tag)} />
        </span>
      ))}
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={safeValue.length === 0 ? placeholder : ''}
        className="flex-1 outline-none min-w-[120px] text-sm"
      />
    </div>
  );
};

export default TagInput;