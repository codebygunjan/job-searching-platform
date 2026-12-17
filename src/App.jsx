import { Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import { Route } from "react-router-dom";
import AppliedJobs from "./pages/AppliedJobs";
import SavedJobs from "./pages/SavedJobs";
import { useEffect, useState } from "react";
import Footer from "./pages/Footer";

const App = () => {
  const [savedJobs, setSavedJobs] = useState(
    JSON.parse(localStorage.getItem("savedJobs")) || [],
  );

  const [appliedJobs, setAppliedJobs] = useState(
    JSON.parse(localStorage.getItem("appliedJobs")) || [],
  );

  useEffect(() => {
    localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
  }, [savedJobs]);

  useEffect(() => {
    localStorage.setItem("appliedJobs", JSON.stringify(appliedJobs));
  }, [appliedJobs]);
  return (
    <div>
      <div className="mb-30">
        <Navbar savedJobs={savedJobs} appliedJobs={appliedJobs} />
      </div>
      <div className="min-h-[70vh]">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                savedJobs={savedJobs}
                setSavedJobs={setSavedJobs}
                appliedJobs={appliedJobs}
                setAppliedJobs={setAppliedJobs}
              />
            }
          />
          <Route
            path="/applied"
            element={
              <AppliedJobs
                appliedJobs={appliedJobs}
                setAppliedJobs={setAppliedJobs}
              />
            }
          />
          <Route
            path="/saved"
            element={
              <SavedJobs savedJobs={savedJobs} setSavedJobs={setSavedJobs} />
            }
          />
        </Routes>
      </div>
      <Footer />
    </div>
  );
};

export default App;
