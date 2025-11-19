'use client';

import Modal from 'react-modal';

interface IndicatorModalProps {
  isOpen: boolean;
  onRequestClose: () => void;
  onSelectIndicator: (indicator: string) => void;
}

const customStyles = {
  content: {
    top: '50%',
    left: '50%',
    right: 'auto',
    bottom: 'auto',
    marginRight: '-50%',
    transform: 'translate(-50%, -50%)',
    background: '#2d3748',
    color: 'white',
    border: '1px solid #4a5568',
  },
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
  },
};

Modal.setAppElement('body');

export const IndicatorModal = ({ isOpen, onRequestClose, onSelectIndicator }: IndicatorModalProps) => {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      style={customStyles}
      contentLabel="Select Indicator"
    >
      <h2 className="text-xl mb-4">Select an Indicator</h2>
      <div className="flex flex-col space-y-2">
        <button onClick={() => onSelectIndicator('RSI')} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          RSI
        </button>
        <button onClick={() => onSelectIndicator('Bollinger Bands')} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          Bollinger Bands
        </button>
      </div>
    </Modal>
  );
};
