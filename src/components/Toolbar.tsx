'use client';

interface ToolbarProps {
  onDrawSupportResistance: () => void;
  onOpenIndicatorModal: () => void;
}

export const Toolbar = ({ onDrawSupportResistance, onOpenIndicatorModal }: ToolbarProps) => {
  return (
    <div className="bg-gray-800 text-white p-2 rounded-md flex space-x-4">
      <button onClick={onDrawSupportResistance} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        Draw S/R
      </button>
      <button onClick={onOpenIndicatorModal} className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
        Indicators
      </button>
    </div>
  );
};
