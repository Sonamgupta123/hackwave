import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import "./NormalUser.css";

const NormalUser = () => {
  const [mode, setMode] = useState(null); // "text" | "voice"
  const [listeningType, setListeningType] = useState(null); // "query" | "complaint"
  const [queryText, setQueryText] = useState("");
  const [complaintText, setComplaintText] = useState("");
  const [reply, setReply] = useState("");

  const recognitionRef = useRef(null);

  const userId = "12345"; // Replace with actual logged-in user ID

  // Initialize Speech Recognition once
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support Speech Recognition");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = false;

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      if (listeningType === "query") {
        setQueryText(text);
        sendQuery(text);
      } else if (listeningType === "complaint") {
        setComplaintText(text);
        sendComplaint(text);
      }
    };

    recognition.onend = () => {
      setListeningType(null); // reset mic button
    };

    recognitionRef.current = recognition;
  }, [listeningType]);

  const startListening = (type) => {
    if (!recognitionRef.current) return;
    setListeningType(type);
    recognitionRef.current.start();
  };

  const speak = (text) => {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    window.speechSynthesis.speak(speech);
  };

  // ---------- API Calls ----------
  const sendQuery = async (queryText) => {
    try {
      const res = await axios.post("http://localhost:3001/normal-user/add", {
        userId,
        queryText,
      });
      const response =
        res.data.query.response || "Query saved, waiting for reply";
      setReply(response);
      speak(response);
    } catch (err) {
      console.error(err);
      setReply("Error saving query");
      speak("Error saving query");
    }
  };

  const sendComplaint = async (complaintText) => {
    try {
      await axios.post("http://localhost:3001/normal-user/complaint", {
        userId,
        complaintText,
      });
      alert("Complaint submitted successfully!");
      speak("Your complaint has been submitted successfully.");
    } catch (err) {
      console.error(err);
      alert("Error submitting complaint");
      speak("Error submitting complaint.");
    }
  };

  // ---------- JSX ----------
  return (
    <section className="normal-user">
      <h2>Welcome Normal User</h2>

      {!mode && (
        <div className="mode-btns">
          <button onClick={() => setMode("text")}>Text Mode</button>
          <button onClick={() => setMode("voice")}>Voice Mode</button>
        </div>
      )}

      {/* ---------- TEXT MODE ---------- */}
      {mode === "text" && (
        <div className="text-mode">
          <h3>Text Query</h3>
          <input
            type="text"
            placeholder="Enter your query..."
            onBlur={(e) => sendQuery(e.target.value)}
          />
          {reply && (
            <p>
              <strong>Reply:</strong> {reply}
            </p>
          )}

          <h3>Text Complaint</h3>
          <textarea
            placeholder="Enter your complaint..."
            onBlur={(e) => sendComplaint(e.target.value)}
          ></textarea>
        </div>
      )}

      {/* ---------- VOICE MODE ---------- */}
      {mode === "voice" && (
        <div className="voice-mode">
          <h3>Choose Voice Option</h3>
          <button
            className={`mic-btn ${listeningType === "query" ? "active" : ""}`}
            onClick={() => startListening("query")}
          >
            🎤 Query Mic
          </button>

          <button
            className={`mic-btn ${listeningType === "complaint" ? "active" : ""}`}
            onClick={() => startListening("complaint")}
          >
            🎤 Complaint Mic
          </button>

          <div className="output">
            <h4>Query:</h4>
            <p>{queryText || "Not recorded yet..."}</p>
            {reply && <p><strong>Reply:</strong> {reply}</p>}
          </div>

          <div className="output">
            <h4>Complaint:</h4>
            <p>{complaintText || "Not recorded yet..."}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default NormalUser;
