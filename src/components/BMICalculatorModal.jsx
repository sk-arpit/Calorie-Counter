import { useState } from 'react';
import { Modal, Button, Form, Alert } from 'react-bootstrap';

const BMICalculatorModal = ({ show, onHide }) => {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmiResult, setBmiResult] = useState(null);
  const [error, setError] = useState('');

  const calculateBMI = () => {
    setError('');
    setBmiResult(null);

    if (!weight || !height || weight <= 0 || height <= 0) {
      setError('Please enter valid positive numbers for weight and height.');
      return;
    }

    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    const roundedBmi = Math.round(bmi * 10) / 10;

    let category = '';
    let variant = '';

    if (bmi < 18.5) {
      category = 'Underweight';
      variant = 'info';
    } else if (bmi < 25) {
      category = 'Normal weight';
      variant = 'success';
    } else if (bmi < 30) {
      category = 'Overweight';
      variant = 'warning';
    } else {
      category = 'Obese';
      variant = 'danger';
    }

    setBmiResult({ value: roundedBmi, category, variant });
  };

  const handleClose = () => {
    setWeight('');
    setHeight('');
    setBmiResult(null);
    setError('');
    onHide();
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton className="bg-dark text-white border-secondary">
        <Modal.Title>BMI Calculator</Modal.Title>
      </Modal.Header>
      <Modal.Body className="bg-dark text-white">
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Weight (kg)</Form.Label>
            <Form.Control
              type="number"
              placeholder="e.g. 70"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Height (cm)</Form.Label>
            <Form.Control
              type="number"
              placeholder="e.g. 175"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
          </Form.Group>
          
          {error && <Alert variant="danger">{error}</Alert>}

          {bmiResult && (
            <Alert variant={bmiResult.variant} className="text-center">
              <h4>BMI: {bmiResult.value}</h4>
              <p className="mb-0 fw-bold">{bmiResult.category}</p>
            </Alert>
          )}
        </Form>
      </Modal.Body>
      <Modal.Footer className="bg-dark border-secondary">
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
        <Button variant="primary" onClick={calculateBMI}>
          Calculate
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default BMICalculatorModal;
