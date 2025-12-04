import { useState } from 'react';
import { Modal } from 'react-bootstrap';

const MessMenuModal = ({ show, onHide }) => {
  const [zoomed, setZoomed] = useState(false);

  const handleImageClick = () => {
    setZoomed(!zoomed);
  };

  const handleClose = () => {
    setZoomed(false);
    onHide();
  };

  return (
    <Modal 
      show={show} 
      onHide={handleClose} 
      centered 
      size="lg"
      className="mess-menu-modal"
    >
      <Modal.Header closeButton>
        <Modal.Title>Hostel Mess Menu</Modal.Title>
      </Modal.Header>
      <Modal.Body className="text-center p-0">
        <img
          src="/mess-menu.jpg"
          alt="Weekly Mess Menu"
          className={`mess-menu-image ${zoomed ? 'zoomed' : ''}`}
          onClick={handleImageClick}
          style={{ 
            width: '100%', 
            cursor: zoomed ? 'zoom-out' : 'zoom-in',
            transform: zoomed ? 'scale(1.5)' : 'scale(1)',
            transition: 'transform 0.3s ease'
          }}
        />
        <p className="mess-menu-hint text-muted p-2">
          💡 Click on the image to zoom in/out
        </p>
      </Modal.Body>
    </Modal>
  );
};

export default MessMenuModal;
