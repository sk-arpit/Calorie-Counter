import { Modal, Button, ListGroup, Badge } from 'react-bootstrap';
import { BsTrash } from 'react-icons/bs';

const ManageCustomFoodsModal = ({ show, onHide, customFoods, onDeleteCustomFood }) => {
  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton className="bg-dark text-white border-secondary">
        <Modal.Title>Manage Custom Foods</Modal.Title>
      </Modal.Header>
      <Modal.Body className="bg-dark text-white">
        {customFoods.length === 0 ? (
          <p className="text-center text-muted my-3">No custom foods added yet.</p>
        ) : (
          <ListGroup variant="flush">
            {customFoods.map((food, index) => (
              <ListGroup.Item
                key={index}
                className="bg-dark text-white border-secondary d-flex justify-content-between align-items-center px-0"
              >
                <div>
                  <div className="fw-bold">{food.name}</div>
                  <div className="small text-muted">
                    {food.calories} kcal | {food.protein}g P | {food.carbs}g C
                  </div>
                </div>
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={() => {
                    if (window.confirm(`Delete "${food.name}"?`)) {
                      onDeleteCustomFood(food);
                    }
                  }}
                >
                  <BsTrash />
                </Button>
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </Modal.Body>
      <Modal.Footer className="bg-dark border-secondary">
        <Button variant="secondary" onClick={onHide}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ManageCustomFoodsModal;
