// import React from "react";

// import Full from "./components/Full";
// import Sec from "./components/Sec"
// import Third from "./components/Third";
// import Four from "./components/Four";
// import Fifth from "./components/Fifth";
// import Sixth from "./components/Sixth";
// import Seven from "./components/Seven";

// const App = () => {
//   return (
//     <>
//       <Full />
//       <Sec/>
//       <Third />
//       <Four />
//       <Fifth />
//       <Sixth/>
//       <Seven/>
//     </>
//   );
// };

// export default App;

import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Full from "./components/Full";
import Sec from "./components/Sec";
import Third from "./components/Third";
import Four from "./components/Four";
import Fifth from "./components/Fifth";
import Sixth from "./components/Sixth";
import Seven from "./components/Seven";

import Login from "./components/login";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Existing website */}
        <Route
          path="/"
          element={
            <>
              <Full />
              <Sec />
              <Third />
              <Four />
              <Fifth />
              <Sixth />
              <Seven />
            </>
          }
        />

        {/* Login page */}
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;