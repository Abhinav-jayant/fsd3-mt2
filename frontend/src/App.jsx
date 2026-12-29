import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import ReportItem from "./pages/ReportItem";
import BrowseItems from "./pages/BrowseItems";
import ItemDetails from "./pages/ItemDetails";

const CURRENT_YEAR = new Date().getFullYear();

const getRouteFromHash = () => {
  const hash = window.location.hash.replace(/^#/, "");
  return hash.startsWith("/") ? hash : "/";
};

function App() {
  const [route, setRoute] = useState(getRouteFromHash);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(getRouteFromHash());
      window.scrollTo({ top: 0, behavior: "instant" });
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const navigate = (path) => {
    const target = path.startsWith("/") ? path : `/${path}`;
    if (getRouteFromHash() === target) {
      setRoute(target);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    window.location.hash = target;
  };

  const renderPage = () => {
    if (route === "/report") {
      return <ReportItem onNavigate={navigate} />;
    }
    if (route === "/browse") {
      return <BrowseItems onNavigate={navigate} />;
    }
    const itemMatch = route.match(/^\/items\/([^/]+)$/);
    if (itemMatch) {
      return (
        <ItemDetails
          itemId={decodeURIComponent(itemMatch[1])}
          onNavigate={navigate}
        />
      );
    }
    return <Dashboard onNavigate={navigate} />;
  };

  return (
    <div className="app-shell">
      <Navbar currentPath={route} onNavigate={navigate} />

      <main className="main-content">{renderPage()}</main>

      <footer className="site-footer">
        <div className="footer-inner">
          <p className="footer-brand">
            &copy; {CURRENT_YEAR} CampusFind &mdash; Campus Lost and Found Portal
          </p>
          <p className="footer-student">
            Submitted by: <strong>Abhinav Jayant</strong> &nbsp;|&nbsp; Roll Number:{" "}
            <strong>2500320100035</strong>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
