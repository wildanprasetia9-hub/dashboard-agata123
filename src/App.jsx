
import { useEffect, useState } from "react";
import { initializeApp } from "firebase/app";
import {
  getAuth,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "firebase/auth";

const firebaseConfig = JSON.parse(import.meta.env.VITE_FIREBASE_CONFIG);
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

/* ================= DASHBOARD ================= */
function Dashboard({ user }) {
  return (
    <div style={{ padding: 40 }}>
      <h1>Dashboard By Agata</h1>
      <p>Login sebagai: <b>{user.email}</b></p>
      <p>Dashboard online siap dikembangkan.</p>
      <button onClick={() => signOut(auth)}>Logout</button>
    </div>
  );
}

/* ================= LOGIN ================= */
export default function App() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  const login = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch {
      setError("Login gagal");
    }
  };

  if (!user) {
    return (
      <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center"}}>
        <form onSubmit={login} style={{padding:30,border:"1px solid #eee",borderRadius:12,width:320}}>
          <h2>Login Admin AGATA</h2>
          <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} style={{width:"100%",marginTop:10,padding:8}} />
          <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} style={{width:"100%",marginTop:10,padding:8}} />
          {error && <p style={{color:"red"}}>{error}</p>}
          <button style={{marginTop:15,width:"100%"}}>LOGIN</button>
        </form>
      </div>
    );
  }

  return <Dashboard user={user} />;
}
