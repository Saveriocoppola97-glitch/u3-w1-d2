import "bootstrap/dist/css/bootstrap.min.css";
import CustomNavbar from "./components/CustomNavbar";
import MyFooter from "./components/MyFooter";
import Main from "./components/Main";

function App() {
  return (
    <div className="d-flex flex-column min-vh-100 bg-secondary">
      <header>
        <CustomNavbar />
      </header>
      <main className="flex-grow-1">
        <Main />
      </main>
      <footer>
        <MyFooter />
      </footer>
    </div>
  );
}

export default App;
