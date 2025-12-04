import { Card, Button } from 'react-bootstrap';
import { BsTrash } from 'react-icons/bs';

const FoodLogList = ({ foodEntries, onDeleteEntry, onClearAll }) => {
  if (foodEntries.length === 0) {
    return (
      <Card className="food-log-section">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="section-title mb-0">Today's Food Log</h2>
            <Button variant="secondary" size="sm" onClick={onClearAll} disabled>
              Clear All
            </Button>
          </div>
          <div className="food-log-empty text-center py-5">
            <span className="empty-icon">🍽️</span>
            <p className="mb-1">No food entries yet</p>
            <p className="empty-subtitle text-muted">Start tracking by adding your first meal above</p>
          </div>
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card className="food-log-section">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="section-title mb-0">Today's Food Log</h2>
          <Button variant="secondary" size="sm" onClick={onClearAll}>
            Clear All
          </Button>
        </div>
        <div className="food-log-list">
          {foodEntries.map((entry) => (
            <div key={entry.id} className="food-entry">
              <div className="food-entry-info">
                <div className="food-entry-name">{entry.name}</div>
                <div className="food-entry-details">
                  <div className="food-entry-detail">
                    <span className="detail-label">Quantity:</span>
                    <span className="detail-value">{entry.quantity}g</span>
                  </div>
                  <div className="food-entry-detail">
                    <span className="detail-label">Calories:</span>
                    <span className="detail-value">{entry.calories} kcal</span>
                  </div>
                  <div className="food-entry-detail">
                    <span className="detail-label">Protein:</span>
                    <span className="detail-value">{entry.protein}g</span>
                  </div>
                  <div className="food-entry-detail">
                    <span className="detail-label">Carbs:</span>
                    <span className="detail-value">{entry.carbs || 0}g</span>
                  </div>
                </div>
              </div>
              <div className="food-entry-actions">
                <Button
                  variant="outline-danger"
                  size="sm"
                  className="btn-icon"
                  onClick={() => onDeleteEntry(entry.id)}
                  aria-label="Delete entry"
                >
                  <BsTrash />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card.Body>
    </Card>
  );
};

export default FoodLogList;
