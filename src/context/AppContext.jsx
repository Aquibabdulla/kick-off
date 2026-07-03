import React, { createContext, useState, useEffect, useContext } from 'react';
import {
  loginWithGoogle,
  logout,
  getSavedUser,
  checkIsAdmin,
  fetchParticipants,
  fetchScoreHistory,
  addParticipant,
  addScoreRecord,
  deleteScoreRecord,
  recalculateRanksFirestore,
  fetchMatchCenter,
  updateMatchCenter,
  isMock
} from '../firebase';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [participants, setParticipants] = useState([]);
  const [scores, setScores] = useState([]);
  const [matchCenter, setMatchCenter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  // Load initial data
  const loadData = async () => {
    try {
      setLoading(true);
      const parts = await fetchParticipants();
      const scHistory = await fetchScoreHistory();
      const mcData = await fetchMatchCenter();
      setParticipants(parts);
      setScores(scHistory);
      setMatchCenter(mcData);
    } catch (error) {
      console.error("Error loading scoreboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Check for saved user on load
    const saved = getSavedUser();
    if (saved) {
      setUser(saved);
      setIsAdmin(checkIsAdmin(saved));
    }
    
    loadData();
  }, []);

  const handleLogin = async () => {
    try {
      const loggedUser = await loginWithGoogle();
      if (loggedUser) {
        setUser(loggedUser);
        const adminCheck = checkIsAdmin(loggedUser);
        setIsAdmin(adminCheck);
        return { user: loggedUser, isAdmin: adminCheck };
      }
    } catch (error) {
      console.error("Login failed:", error);
      alert("Login failed. Check console or mock credentials.");
    }
    return null;
  };

  const handleLogout = async () => {
    try {
      await logout();
      setUser(null);
      setIsAdmin(false);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const addNewParticipant = async (username) => {
    setActionLoading(true);
    try {
      await addParticipant(username);
      await loadData(); // Reload rankings
      return true;
    } catch (error) {
      alert(error.message || "Failed to add participant");
      return false;
    } finally {
      setActionLoading(false);
    }
  };

  const awardPoints = async (username, event, points, date) => {
    setActionLoading(true);
    try {
      await addScoreRecord(username, event, points, date);
      await loadData(); // Reload rankings and score logs
      return true;
    } catch (error) {
      alert(error.message || "Failed to award points");
      return false;
    } finally {
      setActionLoading(false);
    }
  };

  const removePoints = async (scoreId, username, points) => {
    setActionLoading(true);
    try {
      await deleteScoreRecord(scoreId, username, points);
      await loadData(); // Reload rankings and score logs
      return true;
    } catch (error) {
      alert(error.message || "Failed to remove points");
      return false;
    } finally {
      setActionLoading(false);
    }
  };

  const forceRecalculateRanks = async () => {
    setActionLoading(true);
    try {
      await recalculateRanksFirestore();
      await loadData();
      alert("Ranks successfully recalculated and updated!");
    } catch (error) {
      console.error("Recalculation error:", error);
      alert("Failed to recalculate ranks.");
    } finally {
      setActionLoading(false);
    }
  };

  const editMatchCenter = async (data) => {
    setActionLoading(true);
    try {
      await updateMatchCenter(data);
      setMatchCenter(data);
      return true;
    } catch (error) {
      alert("Failed to update Match Center");
      return false;
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <AppContext.Provider value={{
      user,
      isAdmin,
      participants,
      scores,
      loading,
      actionLoading,
      isMock,
      matchCenter,
      editMatchCenter,
      login: handleLogin,
      logout: handleLogout,
      addNewParticipant,
      awardPoints,
      removePoints,
      recalculateRanks: forceRecalculateRanks,
      refreshData: loadData
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
export default AppContext;
