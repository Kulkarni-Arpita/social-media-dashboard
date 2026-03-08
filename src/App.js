import React from "react";
import Home from "./pages/Home";
import ProfilePage from "./pages/ProfilePage";
import Notifications from "./pages/Notifications";
import Header from "./components/Header/Header";

function App() {
  return (
    <div>

      <Header />

      <Home />

      <ProfilePage />

      <Notifications />

    </div>
  );
}

export default App;
