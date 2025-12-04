import { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';

const SettingsModal = ({ show, onHide, dailyGoals, onSaveGoals }) => {
  const [calorieGoal, setCalorieGoal] = useState(dailyGoals.calories);
  const [proteinGoal, setProteinGoal] = useState(dailyGoals.protein);
  const [carbsGoal, setCarbsGoal] = useState(dailyGoals.carbs || 250);

  const handleSave = () => {
    if (calorieGoal > 0 && proteinGoal > 0 && carbsGoal > 0) {
      onSaveGoals({ 
        calories: parseInt(calorieGoal), 
        protein: parseInt(proteinGoal),
        carbs: parseInt(carbsGoal)
      });
      onHide();
    } else {
      alert('Please enter valid goals');
    }
  };

  return (
    <Modal show={show} onHide={onHide} centered className="settings-modal">
      <Modal.Header closeButton>
        <Modal.Title>Daily Goals</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Calorie Goal (kcal)</Form.Label>
            <Form.Control
              type="number"
              min="0"
              step="50"
              value={calorieGoal}
              onChange={(e) => setCalorieGoal(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Protein Goal (g)</Form.Label>
            <Form.Control
              type="number"
              min="0"
              step="5"
              value={proteinGoal}
              onChange={(e) => setProteinGoal(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Carbs Goal (g)</Form.Label>
            <Form.Control
              type="number"
              min="0"
              step="5"
              value={carbsGoal}
              onChange={(e) => setCarbsGoal(e.target.value)}
            />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleSave}>
          Save Goals
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default SettingsModal;
