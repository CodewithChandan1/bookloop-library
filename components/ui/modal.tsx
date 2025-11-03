import { Card } from "./card"
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  maxWidth?: string;
}

const Modal = ({ isOpen, onClose, children, maxWidth = 'max-w-2xl' }: ModalProps) => {
  if (!isOpen) return null;

  return (
   <div className="fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-300">
  <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity duration-300" />
  <div className={`relative ${maxWidth} w-full mx-4 max-h-[90vh] overflow-y-auto transform transition-all duration-300 scale-95`}>
    <Card className="bg-white shadow-lg rounded-xl">
      {children}
    </Card>
  </div>
</div>

  );
};

export default Modal;