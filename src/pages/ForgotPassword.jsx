



// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const ForgotPassword = () => {
//   const [email, setEmail] = useState("");
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const sendOtp = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const res = await fetch(
//         "http://localhost:5000/api/auth/forgot-password",
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ email }),
//         }
//       );

//       const data = await res.json();

//       if (res.ok) {
//         alert("OTP sent to your email ✅");
//         navigate("/reset-password");
//       } else {
//         alert(data.message || "Something went wrong");
//       }
//     } catch (err) {
//       alert("Server error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={styles.page}>
//       <div style={styles.overlay}></div>

//       <form onSubmit={sendOtp} style={styles.card}>
//         <h2 style={styles.heading}>Forgot Password</h2>
//         <p style={styles.subText}>
//           Enter your registered email. We’ll send you an OTP to reset your
//           password.
//         </p>

//         <input
//           type="email"
//           placeholder="Email address"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//           style={styles.input}
//         />

//         <button type="submit" disabled={loading} style={styles.button}>
//           {loading ? "Sending OTP..." : "Send OTP"}
//         </button>

//         <p style={styles.footerText}>
//           Remembered your password?{" "}
//           <span onClick={() => navigate("/login")} style={styles.link}>
//             Login
//           </span>
//         </p>
//       </form>
//     </div>
//   );
// };

// const styles = {
//   page: {
//     minHeight: "100vh",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundImage:
//       "url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d')",
//     backgroundSize: "cover",
//     backgroundPosition: "center",
//     position: "relative",
//     fontFamily: "Inter, sans-serif",
//   },

//   overlay: {
//     position: "absolute",
//     inset: 0,
//     background:
//       "linear-gradient(135deg, rgba(225,225,225,0.85), rgba(225,225,225,0.9))",
//   },

//   card: {
//     position: "relative",
//     width: 400,
//     padding: "32px 28px",
//     borderRadius: 16,
//     background: "rgba(255,255,255,0.95)",
//     boxShadow: "0 25px 60px rgba(0,0,0,0.25)",
//     zIndex: 1,
//   },

//   heading: {
//     textAlign: "center",
//     marginBottom: 8,
//     fontSize: 24,
//     fontWeight: 700,
//     color: "#0f172a",
//   },

//   subText: {
//     textAlign: "center",
//     fontSize: 14,
//     color: "#475569",
//     marginBottom: 24,
//   },

//   input: {
//     width: "100%",
//     padding: "14px 16px",
//     borderRadius: 10,
//     border: "1px solid #cbd5e1",
//     fontSize: 15,
//     outline: "none",
//     marginBottom: 20,
//   },

//   button: {
//     width: "100%",
//     padding: "14px",
//     borderRadius: 10,
//     background: "#0f172a",
//     color: "#fff",
//     border: "none",
//     fontSize: 15,
//     fontWeight: 600,
//     cursor: "pointer",
//     transition: "0.3s",
//   },

//   footerText: {
//     marginTop: 20,
//     textAlign: "center",
//     fontSize: 14,
//     color: "#475569",
//   },

//   link: {
//     color: "#0f172a",
//     fontWeight: 600,
//     cursor: "pointer",
//   },
// };

// export default ForgotPassword;



import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { Mail, ArrowRight, ShieldCheck, Sparkles, Building2, KeyRound } from "lucide-react";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const sendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(
        "http://localhost:5000/api/auth/forgot-password",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );

      const data = await res.json();

      if (data.success) {
        toast.success("OTP sent to your email. Proceed to reset sequence.");
        localStorage.setItem("resetEmail", email);
        navigate("/reset-password");
      } else {
        toast.error(data.message || "System error during OTP generation.");
      }
    } catch (error) {
      toast.error("Critical: Master server communication failure.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.overlay}></div>

      <form onSubmit={sendOtp} style={styles.card}>
        <h2 style={styles.heading}>Forgot Password</h2>
        <p style={styles.subText}>
          Enter your registered email. We’ll send you an OTP to reset your
          password.
        </p>

        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={styles.input}
        />

        <button type="submit" disabled={loading} style={styles.button}>
          {loading ? "Sending OTP..." : "Send OTP"}
        </button>

        <p style={styles.footerText}>
          Remembered your password?{" "}
          <span onClick={() => navigate("/login")} style={styles.link}>
            Login
          </span>
        </p>
      </form>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    position: "relative",
    fontFamily: "Inter, sans-serif",
  },
  overlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(135deg, rgba(225,225,225,0.85), rgba(225,225,225,0.9))",
  },
  card: {
    position: "relative",
    width: 400,
    padding: "32px 28px",
    borderRadius: 16,
    background: "rgba(255,255,255,0.95)",
    boxShadow: "0 25px 60px rgba(0,0,0,0.25)",
    zIndex: 1,
  },
  heading: {
    textAlign: "center",
    marginBottom: 8,
    fontSize: 24,
    fontWeight: 700,
    color: "#0f172a",
  },
  subText: {
    textAlign: "center",
    fontSize: 14,
    color: "#475569",
    marginBottom: 24,
  },
  input: {
    width: "100%",
    padding: "14px 16px",
    borderRadius: 10,
    border: "1px solid #cbd5e1",
    fontSize: 15,
    outline: "none",
    marginBottom: 20,
  },
  button: {
    width: "100%",
    padding: "14px",
    borderRadius: 10,
    background: "#0f172a",
    color: "#fff",
    border: "none",
    fontSize: 15,
    fontWeight: 600,
    cursor: "pointer",
  },
  footerText: {
    marginTop: 20,
    textAlign: "center",
    fontSize: 14,
    color: "#475569",
  },
  link: {
    color: "#0f172a",
    fontWeight: 600,
    cursor: "pointer",
  },
};

export default ForgotPassword;
