import React, { Suspense, lazy } from "react";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "./contexts/ThemeContext";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePage from "./Pages/HomePage";
import GitHubPage from "./Pages/GitHubPage";

// The resume page pulls in the PDF engine, so load it only when visited
const ResumePage = lazy(() => import("./Pages/ResumePage"));

const MainApp = () => {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <Suspense fallback={<div className="min-h-screen" />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/github" element={<GitHubPage />} />
              <Route path="/resume" element={<ResumePage />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </MotionConfig>
    </ThemeProvider>
  );
};

export default MainApp;
