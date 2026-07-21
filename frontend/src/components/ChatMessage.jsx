import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ChatBot from "./pages/ChatBot";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/assistant"
          element={<ChatBot />}
        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;