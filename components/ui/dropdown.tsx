import { ChevronDown } from "lucide-react";
interface DropdownProps {
  items: string[];
  selected?: string;
  onSelect: (item: string) => void;
  isOpen: boolean;
  onToggle: () => void;
  placeholder?: string;
}
 const Dropdown = ({
    items,
    selected,
    onSelect,
    isOpen,
    onToggle,
    placeholder,
  }: DropdownProps) => (
    <div className="relative dropdown-container">
      <button
        onClick={onToggle}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors min-w-[180px] justify-between"
      >
        <span className="truncate">{selected || placeholder}</span>
        <ChevronDown
          size={14}
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg z-50 max-h-48 overflow-y-auto">
          {items.map((item) => (
            <button
              key={item}
              onClick={() => {
                onSelect(item);
                onToggle();
              }}
              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors first:rounded-t-lg last:rounded-b-lg"
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  export default Dropdown;