import { useState } from 'react';
import { Card, Form, Button, Row, Col, Collapse } from 'react-bootstrap';
import { BsPlus } from 'react-icons/bs';

const AddFoodForm = ({ allFoods, onAddFood, onAddCustomFood, onManageCustomFoods }) => {
  const [selectedFood, setSelectedFood] = useState('');
  const [quantity, setQuantity] = useState('');
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [customFood, setCustomFood] = useState({
    name: '',
    calories: '',
    protein: '',
    carbs: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedFood || !quantity || quantity <= 0) {
      alert('Please select a food and enter a valid quantity');
      return;
    }

    const food = allFoods[parseInt(selectedFood)];
    const entry = {
      id: Date.now(),
      name: food.name,
      quantity: parseFloat(quantity),
      calories: Math.round((food.calories * quantity) / 100),
      protein: Math.round((food.protein * quantity) / 100 * 10) / 10,
      carbs: Math.round((food.carbs * quantity) / 100 * 10) / 10
    };

    onAddFood(entry);
    setSelectedFood('');
    setQuantity('');
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (!customFood.name || customFood.calories < 0 || customFood.protein < 0 || customFood.carbs < 0) {
      alert('Please fill in all fields with valid values');
      return;
    }

    onAddCustomFood({
      name: customFood.name,
      calories: parseFloat(customFood.calories),
      protein: parseFloat(customFood.protein),
      carbs: parseFloat(customFood.carbs)
    });

    setCustomFood({ name: '', calories: '', protein: '', carbs: '' });
    setShowCustomForm(false);
    alert(`${customFood.name} added to your food database!`);
  };

  return (
    <Card className="add-food-section mb-4">
      <Card.Body>
        <h2 className="section-title">Add Food Entry</h2>
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={5}>
              <Form.Group className="mb-3">
                <Form.Label>Food Item</Form.Label>
                <Form.Select
                  value={selectedFood}
                  onChange={(e) => setSelectedFood(e.target.value)}
                  required
                >
                  <option value="">Select a food...</option>
                  {allFoods.map((food, index) => (
                    <option key={index} value={index}>
                      {food.name} ({food.calories} kcal, {food.protein}g P, {food.carbs}g C)
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Quantity (g)</Form.Label>
                <Form.Control
                  type="number"
                  min="1"
                  step="1"
                  placeholder="100"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={3} className="d-flex align-items-end">
              <Button type="submit" variant="primary" className="w-100 mb-3 btn-add">
                <BsPlus size={24} /> Add Food
              </Button>
            </Col>
          </Row>
        </Form>

        <div className="custom-food-toggle d-flex justify-content-between align-items-center">
          <Button
            variant="link"
            onClick={() => setShowCustomForm(!showCustomForm)}
            className="p-0"
          >
            + Add custom food
          </Button>
          <Button
            variant="link"
            onClick={onManageCustomFoods}
            className="p-0 text-muted"
            style={{ fontSize: '0.9rem' }}
          >
            Manage Custom Foods
          </Button>
        </div>

        <Collapse in={showCustomForm}>
          <div className="custom-food-form mt-3">
            <Card className="bg-dark">
              <Card.Body>
                <h3 className="h5 mb-3">Add Custom Food</h3>
                <Form onSubmit={handleCustomSubmit}>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Food Name</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="e.g., Homemade Pasta"
                          value={customFood.name}
                          onChange={(e) => setCustomFood({ ...customFood, name: e.target.value })}
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={3}>
                      <Form.Group className="mb-3">
                        <Form.Label>Calories (per 100g)</Form.Label>
                        <Form.Control
                          type="number"
                          min="0"
                          step="1"
                          placeholder="250"
                          value={customFood.calories}
                          onChange={(e) => setCustomFood({ ...customFood, calories: e.target.value })}
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={3}>
                      <Form.Group className="mb-3">
                        <Form.Label>Protein (per 100g)</Form.Label>
                        <Form.Control
                          type="number"
                          min="0"
                          step="0.1"
                          placeholder="10"
                          value={customFood.protein}
                          onChange={(e) => setCustomFood({ ...customFood, protein: e.target.value })}
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={3}>
                      <Form.Group className="mb-3">
                        <Form.Label>Carbs (per 100g)</Form.Label>
                        <Form.Control
                          type="number"
                          min="0"
                          step="0.1"
                          placeholder="20"
                          value={customFood.carbs}
                          onChange={(e) => setCustomFood({ ...customFood, carbs: e.target.value })}
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  <div className="d-flex justify-content-end gap-2">
                    <Button
                      variant="secondary"
                      onClick={() => {
                        setShowCustomForm(false);
                        setCustomFood({ name: '', calories: '', protein: '', carbs: '' });
                      }}
                    >
                      Cancel
                    </Button>
                    <Button type="submit" variant="primary">
                      Save Custom Food
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </div>
        </Collapse>
      </Card.Body>
    </Card>
  );
};

export default AddFoodForm;
