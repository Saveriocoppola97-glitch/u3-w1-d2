import "bootstrap/dist/css/bootstrap.min.css";
import CustomNavbar from "./components/CustomNavbar";
import MyFooter from "./components/MyFooter";
import MainContent from "./components/MainContent";
import Welcome from "./components/Welcome";

function App() {
  return (
    <div className="d-flex flex-column min-vh-100 bg-secondary">
      <header>
        <Welcome />
        <CustomNavbar />
      </header>
      <main className="flex-grow-1">
        <MainContent />
      </main>
      <footer>
        <MyFooter />
      </footer>
    </div>
  );
}

export default App;
