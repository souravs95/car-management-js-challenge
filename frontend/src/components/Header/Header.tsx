
import "./Header.css";

interface HeaderProps {
  title: string;
  subtitle: string;
  totalCars: number;
  showTotalCars: boolean;
}

const Header = ({
  title,
  subtitle,
  totalCars,
  showTotalCars,
}: HeaderProps) => {
  return (
    <header className="app-header">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      {showTotalCars && (
        <div className="total-cars">
          Total Cars: {totalCars}
        </div>
      )}
    </header>
  );
};

export default Header;
