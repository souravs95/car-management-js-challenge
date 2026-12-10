
import useCars from "./hooks/useCar.tsx";
import Header from "./components/Header/Header.tsx";
import InventorySection from "./components/InventorySection/InventorySection.tsx";
import "./App.css";


function App() {

  const {
    cars,
    loading,
    error,
    retry
  } = useCars();

  return (
    <main className="app-container">

     <Header
        title="Car Management Dashboard"
        subtitle="Explore our car inventory"
        totalCars={cars.length}
        showTotalCars={!loading && !error}
      />

      <InventorySection
        cars={cars}
        loading={loading}
        error={error}
        onRetry={retry}
      />

    </main>
  );
}

export default App;
