import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import DashboardPage from "./pages/DashboardPage";
import SearchEntriesPage from "./pages/SearchEntriesPage";
import AddEntryPage from "./pages/AddEntryPage";
import ViewEntriesPage from "./pages/ViewEntriesPage";
import EntryDetailsPage from "./pages/EntryDetailsPage";
import EditEntryPage from "./pages/EditEntryPage";
import DeleteEntryPage from "./pages/DeleteEntryPage";
import GoalsPage from "./pages/GoalsPage";
import AddGoalPage from "./pages/AddGoalPage";
import EditGoalPage from "./pages/EditGoalPage";
import DeleteGoalPage from "./pages/DeleteGoalPage";
import ReportsPage from "./pages/ReportsPage";
import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/search" element={<SearchEntriesPage />} />
        <Route path="/add-entry" element={<AddEntryPage />} />
        <Route path="/entries" element={<ViewEntriesPage />} />
        <Route path="/entries/:id" element={<EntryDetailsPage />} />
        <Route path="/entries/:id/edit" element={<EditEntryPage />} />
        <Route path="/entries/:id/delete" element={<DeleteEntryPage />} />
        <Route path="/goals" element={<GoalsPage />} />
        <Route path="/goals/add" element={<AddGoalPage />} />
        <Route path="/goals/:id/edit" element={<EditGoalPage />} />
        <Route path="/goals/:id/delete" element={<DeleteGoalPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
