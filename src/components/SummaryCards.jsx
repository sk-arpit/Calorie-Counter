import { Row, Col, Card, ProgressBar } from 'react-bootstrap';

const SummaryCards = ({ foodEntries, dailyGoals }) => {
  const totalCalories = foodEntries.reduce((sum, entry) => sum + entry.calories, 0);
  const totalProtein = foodEntries.reduce((sum, entry) => sum + entry.protein, 0);
  const totalCarbs = foodEntries.reduce((sum, entry) => sum + (entry.carbs || 0), 0);

  const calorieProgress = Math.min((totalCalories / dailyGoals.calories) * 100, 100);
  const proteinProgress = Math.min((totalProtein / dailyGoals.protein) * 100, 100);
  const carbsProgress = Math.min((totalCarbs / (dailyGoals.carbs || 250)) * 100, 100);

  const caloriesRemaining = Math.max(dailyGoals.calories - totalCalories, 0);
  const proteinRemaining = Math.max(dailyGoals.protein - totalProtein, 0);
  const carbsRemaining = Math.max((dailyGoals.carbs || 250) - totalCarbs, 0);

  return (
    <Row className="summary-section mb-4">
      <Col md={4} className="mb-3 mb-md-0">
        <Card className="summary-card calories-card h-100">
          <Card.Body>
            <div className="summary-header">
              <span className="summary-icon">🔥</span>
              <h2>Calories</h2>
            </div>
            <div className="summary-content">
              <div className="summary-value">
                <span className="current-value">{totalCalories}</span>
                <span className="separator">/</span>
                <span className="goal-value">{dailyGoals.calories}</span>
              </div>
              <p className="summary-label">kcal</p>
            </div>
            <ProgressBar 
              now={calorieProgress} 
              className="mb-2 calories-progress"
              variant="danger"
            />
            <p className="remaining-text">
              {totalCalories >= dailyGoals.calories
                ? `Goal reached! +${totalCalories - dailyGoals.calories} kcal over`
                : `${caloriesRemaining} kcal remaining`}
            </p>
          </Card.Body>
        </Card>
      </Col>

      <Col md={4} className="mb-3 mb-md-0">
        <Card className="summary-card protein-card h-100">
          <Card.Body>
            <div className="summary-header">
              <span className="summary-icon">💪</span>
              <h2>Protein</h2>
            </div>
            <div className="summary-content">
              <div className="summary-value">
                <span className="current-value">{Math.round(totalProtein * 10) / 10}</span>
                <span className="separator">/</span>
                <span className="goal-value">{dailyGoals.protein}</span>
              </div>
              <p className="summary-label">grams</p>
            </div>
            <ProgressBar 
              now={proteinProgress} 
              className="mb-2 protein-progress"
              variant="info"
            />
            <p className="remaining-text">
              {totalProtein >= dailyGoals.protein
                ? `Goal reached! +${Math.round((totalProtein - dailyGoals.protein) * 10) / 10}g over`
                : `${Math.round(proteinRemaining * 10) / 10}g remaining`}
            </p>
          </Card.Body>
        </Card>
      </Col>

      <Col md={4}>
        <Card className="summary-card carbs-card h-100">
          <Card.Body>
            <div className="summary-header">
              <span className="summary-icon">🍞</span>
              <h2>Carbs</h2>
            </div>
            <div className="summary-content">
              <div className="summary-value">
                <span className="current-value">{Math.round(totalCarbs * 10) / 10}</span>
                <span className="separator">/</span>
                <span className="goal-value">{dailyGoals.carbs || 250}</span>
              </div>
              <p className="summary-label">grams</p>
            </div>
            <ProgressBar 
              now={carbsProgress} 
              className="mb-2 carbs-progress"
              variant="warning"
            />
            <p className="remaining-text">
              {totalCarbs >= (dailyGoals.carbs || 250)
                ? `Goal reached! +${Math.round((totalCarbs - (dailyGoals.carbs || 250)) * 10) / 10}g over`
                : `${Math.round(carbsRemaining * 10) / 10}g remaining`}
            </p>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
};

export default SummaryCards;
