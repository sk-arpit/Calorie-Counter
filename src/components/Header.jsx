import { Container, Navbar, Button } from 'react-bootstrap';
import { BsSun, BsMoon, BsGear, BsCalculator } from 'react-icons/bs';
import { GiMeal } from 'react-icons/gi';

const Header = ({ theme, toggleTheme, onSettingsClick, onMessMenuClick, onBMIClick }) => {
  return (
    <div className="header-wrapper mb-4">
      <Navbar className="header-nav" expand="lg">
        <Container fluid>
          <Navbar.Brand className="app-title">
            <span className="icon">🍎</span>
            Nutrition Tracker
          </Navbar.Brand>
          <div className="d-flex gap-2">
            <Button
              variant="outline-light"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <BsSun size={20} /> : <BsMoon size={20} />}
            </Button>
            <Button
              variant="outline-light"
              className="mess-menu-btn"
              onClick={onMessMenuClick}
              aria-label="Mess Menu"
            >
              <GiMeal size={20} />
            </Button>
            <Button
              variant="outline-light"
              className="bmi-btn"
              onClick={onBMIClick}
              aria-label="BMI Calculator"
            >
              <BsCalculator size={20} />
            </Button>
            <Button
              variant="outline-light"
              className="settings-btn"
              onClick={onSettingsClick}
              aria-label="Settings"
            >
              <BsGear size={20} />
            </Button>
          </div>
        </Container>
      </Navbar>
      <p className="app-subtitle text-center mt-2">Track your daily calories & protein</p>
    </div>
  );
};

export default Header;
