import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut 
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  getDocs, 
  addDoc, 
  doc, 
  updateDoc, 
  setDoc,
  deleteDoc, 
  query, 
  where,
  orderBy
} from 'firebase/firestore';

// Check if Firebase environment variables are configured
const isFirebaseConfigured = 
  import.meta.env.VITE_FIREBASE_API_KEY && 
  import.meta.env.VITE_FIREBASE_PROJECT_ID;

let app;
let auth;
let db;
let isMock = false;

// Whitelisted admin emails
const adminEmails = (import.meta.env.VITE_ADMIN_EMAILS || "")
  .split(",")
  .map(email => email.trim().toLowerCase())
  .filter(email => email.length > 0);

if (isFirebaseConfigured) {
  const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID
  };

  try {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
  } catch (error) {
    console.error("Firebase initialization failed, falling back to mock database:", error);
    isMock = true;
  }
} else {
  console.log("Firebase config not found. Running in MOCK/LOCAL-STORAGE mode.");
  isMock = true;
}

/* ==========================================
   MOCK SYSTEM (Fallback)
   ========================================== */

// Initialize local mock data if empty
const initMockData = () => {
  if (!localStorage.getItem('kickoff26_users')) {
    const defaultUsers = [
      { id: '1', username: '@aquib', totalPoints: 40, rank: 4 },
      { id: '2', username: '@rahul_cr7', totalPoints: 55, rank: 2 },
      { id: '3', username: '@nithin_k', totalPoints: 48, rank: 3 },
      { id: '4', username: '@worldcup_fan', totalPoints: 62, rank: 1 },
      { id: '5', username: '@football_geek', totalPoints: 35, rank: 5 },
      { id: '6', username: '@messi_magic', totalPoints: 24, rank: 6 }
    ];
    localStorage.setItem('kickoff26_users', JSON.stringify(defaultUsers));
  }

  if (!localStorage.getItem('kickoff26_scores')) {
    const defaultScores = [
      { id: 's1', username: '@aquib', event: 'Guess Who', points: 10, date: '2026-06-10' },
      { id: 's2', username: '@aquib', event: 'Quiz Challenge', points: 12, date: '2026-06-11' },
      { id: 's3', username: '@aquib', event: 'Match Prediction', points: 8, date: '2026-06-11' },
      { id: 's4', username: '@aquib', event: 'Poll Battle', points: 5, date: '2026-06-11' },
      { id: 's5', username: '@aquib', event: 'Lucky Challenge', points: 3, date: '2026-06-11' },
      { id: 's6', username: '@aquib', event: 'Player Rating', points: 2, date: '2026-06-11' },
      
      { id: 's7', username: '@rahul_cr7', event: 'Guess Who', points: 20, date: '2026-06-10' },
      { id: 's8', username: '@rahul_cr7', event: 'Quiz Challenge', points: 15, date: '2026-06-11' },
      { id: 's9', username: '@rahul_cr7', event: 'Match Prediction', points: 20, date: '2026-06-11' },
      
      { id: 's10', username: '@worldcup_fan', event: 'Guess Who', points: 20, date: '2026-06-10' },
      { id: 's11', username: '@worldcup_fan', event: 'Quiz Challenge', points: 20, date: '2026-06-11' },
      { id: 's12', username: '@worldcup_fan', event: 'Match Prediction', points: 20, date: '2026-06-11' },
      { id: 's13', username: '@worldcup_fan', event: 'Lucky Challenge', points: 2, date: '2026-06-11' }
    ];
    localStorage.setItem('kickoff26_scores', JSON.stringify(defaultScores));
  }
};

if (isMock) {
  initMockData();
}

/* ==========================================
   AUTHENTICATION API
   ========================================== */

export const loginWithGoogle = async () => {
  if (isMock) {
    // Mock Google Sign-In
    const mockEmail = prompt("Developer/Mock Mode Login\nEnter your email address:", "admin1@gmail.com");
    if (!mockEmail) return null;

    const mockUser = {
      uid: 'mock_uid_' + Math.random().toString(36).substr(2, 9),
      displayName: mockEmail.split('@')[0],
      email: mockEmail.toLowerCase(),
      photoURL: `https://api.dicebear.com/7.x/bottts/svg?seed=${mockEmail}`
    };

    localStorage.setItem('kickoff26_current_user', JSON.stringify(mockUser));
    return mockUser;
  } else {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    return result.user;
  }
};

export const logout = async () => {
  if (isMock) {
    localStorage.removeItem('kickoff26_current_user');
    return true;
  } else {
    await signOut(auth);
    return true;
  }
};

export const getSavedUser = () => {
  if (isMock) {
    const saved = localStorage.getItem('kickoff26_current_user');
    return saved ? JSON.parse(saved) : null;
  }
  return auth ? auth.currentUser : null;
};

// Check if user email is authorized as admin
export const checkIsAdmin = (user) => {
  if (!user || !user.email) return false;
  // If no admin emails configured, allow any google account in mock mode for testing
  if (isMock && adminEmails.length === 0) return true;
  return adminEmails.includes(user.email.toLowerCase());
};

/* ==========================================
   FIRESTORE / DATABASE DATABASE OPERATIONS
   ========================================== */

// 1. Fetch all participants (auto-ranked)
export const fetchParticipants = async () => {
  if (isMock) {
    const users = JSON.parse(localStorage.getItem('kickoff26_users') || '[]');
    // Sort descending by points
    return users.sort((a, b) => b.totalPoints - a.totalPoints);
  } else {
    const usersCol = collection(db, 'users');
    const q = query(usersCol, orderBy('totalPoints', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }
};

// 2. Fetch score history entries
export const fetchScoreHistory = async (username = null) => {
  if (isMock) {
    const scores = JSON.parse(localStorage.getItem('kickoff26_scores') || '[]');
    let filtered = scores;
    if (username) {
      filtered = scores.filter(s => s.username.toLowerCase() === username.toLowerCase());
    }
    // Sort by date descending
    return filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  } else {
    const scoresCol = collection(db, 'scores');
    let q = query(scoresCol, orderBy('date', 'desc'));
    if (username) {
      q = query(scoresCol, where('username', '==', username), orderBy('date', 'desc'));
    }
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }
};

// 3. Add a participant
export const addParticipant = async (username) => {
  const formattedUsername = username.startsWith('@') ? username.toLowerCase() : `@${username.toLowerCase()}`;
  
  if (isMock) {
    const users = JSON.parse(localStorage.getItem('kickoff26_users') || '[]');
    
    // Check if user already exists
    if (users.find(u => u.username === formattedUsername)) {
      throw new Error("Participant already exists!");
    }

    const newUser = {
      id: 'u_' + Math.random().toString(36).substr(2, 9),
      username: formattedUsername,
      totalPoints: 0,
      rank: users.length + 1
    };

    users.push(newUser);
    localStorage.setItem('kickoff26_users', JSON.stringify(users));
    recalculateRanksLocal();
    return newUser;
  } else {
    // Check if exists first
    const usersCol = collection(db, 'users');
    const q = query(usersCol, where('username', '==', formattedUsername));
    const snap = await getDocs(q);
    if (!snap.empty) {
      throw new Error("Participant already exists!");
    }

    const docRef = await addDoc(usersCol, {
      username: formattedUsername,
      totalPoints: 0,
      rank: 0
    });
    
    await recalculateRanksFirestore();
    return { id: docRef.id, username: formattedUsername, totalPoints: 0, rank: 0 };
  }
};

// 4. Award/Add score entry
export const addScoreRecord = async (username, event, points, date) => {
  const formattedUsername = username.startsWith('@') ? username.toLowerCase() : `@${username.toLowerCase()}`;
  const pts = parseInt(points);

  if (isMock) {
    const scores = JSON.parse(localStorage.getItem('kickoff26_scores') || '[]');
    const newScore = {
      id: 's_' + Math.random().toString(36).substr(2, 9),
      username: formattedUsername,
      event,
      points: pts,
      date: date || new Date().toISOString().split('T')[0]
    };
    scores.push(newScore);
    localStorage.setItem('kickoff26_scores', JSON.stringify(scores));

    // Update user total
    const users = JSON.parse(localStorage.getItem('kickoff26_users') || '[]');
    const userIndex = users.findIndex(u => u.username === formattedUsername);
    if (userIndex !== -1) {
      users[userIndex].totalPoints = (users[userIndex].totalPoints || 0) + pts;
      localStorage.setItem('kickoff26_users', JSON.stringify(users));
      recalculateRanksLocal();
    }
    return newScore;
  } else {
    // Add score record
    const scoresCol = collection(db, 'scores');
    await addDoc(scoresCol, {
      username: formattedUsername,
      event,
      points: pts,
      date: date || new Date().toISOString().split('T')[0]
    });

    // Find user doc to update totalPoints
    const usersCol = collection(db, 'users');
    const q = query(usersCol, where('username', '==', formattedUsername));
    const userSnap = await getDocs(q);
    
    if (!userSnap.empty) {
      const userDoc = userSnap.docs[0];
      const newTotal = (userDoc.data().totalPoints || 0) + pts;
      await updateDoc(doc(db, 'users', userDoc.id), {
        totalPoints: newTotal
      });
      await recalculateRanksFirestore();
    }
    return true;
  }
};

// 5. Delete a score record
export const deleteScoreRecord = async (scoreId, username, points) => {
  if (isMock) {
    let scores = JSON.parse(localStorage.getItem('kickoff26_scores') || '[]');
    scores = scores.filter(s => s.id !== scoreId);
    localStorage.setItem('kickoff26_scores', JSON.stringify(scores));

    // Update user total
    const users = JSON.parse(localStorage.getItem('kickoff26_users') || '[]');
    const userIndex = users.findIndex(u => u.username === username);
    if (userIndex !== -1) {
      users[userIndex].totalPoints = Math.max(0, (users[userIndex].totalPoints || 0) - points);
      localStorage.setItem('kickoff26_users', JSON.stringify(users));
      recalculateRanksLocal();
    }
    return true;
  } else {
    // Delete record
    await deleteDoc(doc(db, 'scores', scoreId));

    // Find user doc to update totalPoints
    const usersCol = collection(db, 'users');
    const q = query(usersCol, where('username', '==', username));
    const userSnap = await getDocs(q);

    if (!userSnap.empty) {
      const userDoc = userSnap.docs[0];
      const newTotal = Math.max(0, (userDoc.data().totalPoints || 0) - points);
      await updateDoc(doc(db, 'users', userDoc.id), {
        totalPoints: newTotal
      });
      await recalculateRanksFirestore();
    }
    return true;
  }
};

/* ==========================================
   RANK CALCULATION LOGIC
   ========================================== */

const recalculateRanksLocal = () => {
  const users = JSON.parse(localStorage.getItem('kickoff26_users') || '[]');
  // Sort by points descending
  users.sort((a, b) => b.totalPoints - a.totalPoints);
  
  // Assign ranks (handle ties)
  let currentRank = 1;
  for (let i = 0; i < users.length; i++) {
    if (i > 0 && users[i].totalPoints < users[i - 1].totalPoints) {
      currentRank = i + 1;
    }
    users[i].rank = currentRank;
  }
  
  localStorage.setItem('kickoff26_users', JSON.stringify(users));
};

export const recalculateRanksFirestore = async () => {
  if (isMock) {
    recalculateRanksLocal();
    return;
  }

  const usersCol = collection(db, 'users');
  const snapshot = await getDocs(usersCol);
  const users = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));

  // Sort by totalPoints desc
  users.sort((a, b) => (b.totalPoints || 0) - (a.totalPoints || 0));

  let currentRank = 1;
  for (let i = 0; i < users.length; i++) {
    if (i > 0 && (users[i].totalPoints || 0) < (users[i - 1].totalPoints || 0)) {
      currentRank = i + 1;
    }
    // Update doc
    const userDocRef = doc(db, 'users', users[i].id);
    await updateDoc(userDocRef, { rank: currentRank });
  }
};

/* ==========================================
   MATCH CENTER OPERATIONS
   ========================================== */

const defaultMatchCenter = {
  featuredMatch: "USA vs England",
  matchTime: "June 12, 2026 - 19:30 IST",
  matchFacts: "• England has won their last 3 meetings against the USA.\n• Both teams are currently undefeated in the group stage.",
  playersToWatch: "• Christian Pulisic (USA) - Winger in top form.\n• Jude Bellingham (ENG) - Midfielder to watch.",
  schedule: "• Jun 12 - USA vs England (Group B) - 19:30 IST\n• Jun 13 - Argentina vs Poland (Group C) - 22:30 IST\n• Jun 14 - France vs Denmark (Group D) - 19:30 IST"
};

export const fetchMatchCenter = async () => {
  if (isMock) {
    const data = localStorage.getItem('kickoff26_match_center');
    return data ? JSON.parse(data) : defaultMatchCenter;
  } else {
    try {
      const docRef = doc(db, 'settings', 'match_center');
      const snap = await getDocs(query(collection(db, 'settings'), where('__name__', '==', 'match_center')));
      if (!snap.empty) {
        return snap.docs[0].data();
      }
      return defaultMatchCenter;
    } catch (e) {
      console.error("Error fetching match center:", e);
      return defaultMatchCenter;
    }
  }
};

export const updateMatchCenter = async (data) => {
  if (isMock) {
    localStorage.setItem('kickoff26_match_center', JSON.stringify(data));
    return true;
  } else {
    try {
      const docRef = doc(db, 'settings', 'match_center');
      await setDoc(docRef, data);
    } catch (e) {
      console.error("Error updating match center:", e);
      throw e;
    }
    return true;
  }
};

export { isMock };
export default db;
