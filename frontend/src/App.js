// import React, { useMemo, useState } from "react";
// import { ThemeProvider } from "@mui/material/styles";
// import CssBaseline from "@mui/material/CssBaseline";
// import { getTheme } from "./theme";
// import Sidebar from "./components/Sidebar";
// import Header from "./components/Header";

// import DashboardPage from "./pages/DashboardPage";
// import Box from "@mui/material/Box";
// import { LanguageProvider } from "./context/LanguageContext"; // lagauge

// const defaultTheme = {
//   primary: "#1976d2",
//   secondary: "#90caf9",
//   background: "#e3f2fd",
//   text: "#0d47a1",
//   buttonText: "#ffffff",
//   radius: 10,
//   mode: "light",
// };

// export default function App() {
//   const [mode, setMode] = useState("light");
//   const [selectedTheme, setSelectedTheme] = useState(defaultTheme);
//   const [sidebarOpen, setSidebarOpen] = useState(true);
//   const theme = useMemo(
//     () => getTheme(selectedTheme, mode),
//     [selectedTheme, mode]
//   );

//   return (
//     // lagauge
//     <LanguageProvider>
//       <ThemeProvider theme={theme}>
//         <CssBaseline />

//         <Box
//           sx={{
//             display: "flex",
//             minHeight: "100vh",
//             width: "100%",
//             bgcolor: "background.default", // 🔥 dark/light hisaabe background
//             color: "text.primary", // 🔥 dark/light hisaabe text
//           }}
//         >
//           <Sidebar
//             open={sidebarOpen}
//             onToggle={() => setSidebarOpen((s) => !s)}
//           />

//           <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
//             <Header
//               title="Dashboard"
//               mode={mode}
//               onModeChange={(m) => setMode(m)}
//               onMenuToggle={() => setSidebarOpen((s) => !s)}
//             />
//             <main className="main-content">
//               <DashboardPage applyTheme={setSelectedTheme} />
//             </main>
//           </Box>
//         </Box>
//       </ThemeProvider>
//     </LanguageProvider>
//   );
// }

import React, { useMemo, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { getTheme } from "./theme";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import DashboardPage from "./pages/DashboardPage";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";

import Box from "@mui/material/Box";
import { LanguageProvider } from "./context/LanguageContext";

import BlogPage from "./pages/BlogPage";

const defaultTheme = {
  primary: "#1976d2",
  secondary: "#90caf9",
  background: "#e3f2fd",
  text: "#0d47a1",
  buttonText: "#ffffff",
  radius: 10,
  mode: "light",
};

export default function App() {
  const [mode, setMode] = useState("light");
  const [selectedTheme, setSelectedTheme] = useState(defaultTheme);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const theme = useMemo(
    () => getTheme(selectedTheme, mode),
    [selectedTheme, mode]
  );

  return (
    <LanguageProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <BrowserRouter>
          <Routes>
            {/* PUBLIC ROUTES */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* PROTECTED ROUTE */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Box
                    sx={{
                      display: "flex",
                      minHeight: "100vh",
                    }}
                  >
                    <Sidebar
                      open={sidebarOpen}
                      onToggle={() => setSidebarOpen((s) => !s)}
                    />

                    <Box sx={{ flex: 1 }}>
                      <Header
                        mode={mode}
                        onModeChange={(m) => setMode(m)}
                        onMenuToggle={() => setSidebarOpen((s) => !s)}
                      />
                      <DashboardPage applyTheme={setSelectedTheme} />
                    </Box>
                  </Box>
                </ProtectedRoute>
              }
            />

            {/* BLOG ROUTE – ONLY ADD */}
            <Route
              path="/blogs"
              element={
                <ProtectedRoute>
                  <Box
                    sx={{
                      display: "flex",
                      minHeight: "100vh",
                    }}
                  >
                    <Sidebar
                      open={sidebarOpen}
                      onToggle={() => setSidebarOpen((s) => !s)}
                    />

                    <Box sx={{ flex: 1 }}>
                      <Header
                        mode={mode}
                        onModeChange={(m) => setMode(m)}
                        onMenuToggle={() => setSidebarOpen((s) => !s)}
                      />

                      {/* BLOG PAGE */}
                      <BlogPage />
                    </Box>
                  </Box>
                </ProtectedRoute>
              }
            />

            {/* DEFAULT ROUTE → login redirect */}
            <Route path="*" element={<Login />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </LanguageProvider>
  );
}
