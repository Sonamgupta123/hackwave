import { useEffect, useState } from "react";
import Vapi from "@vapi-ai/web";
import "./VoiceAssistant.css";

const VoiceAssistant = () => {
  const [vapi, setVapi] = useState(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const vapiInstance = new Vapi("821a2c08-3f11-41e0-8b5b-4db90e3cbafd");

    vapiInstance.on("call-start", () => setConnected(true));
    vapiInstance.on("call-end", () => setConnected(false));

    setVapi(vapiInstance);

    return () => vapiInstance.stop();
  }, []);

  const toggleAssistant = () => {
    if (!vapi) return;

    if (!connected) {
      vapi.start("82b77caf-aaca-4557-9ff9-c5f1bb868794");
    } else {
      vapi.stop();
    }
  };

  return (
    <div className="voice-assistant">
      <button
        className={`mic-btn ${connected ? "active" : ""}`}
        onClick={toggleAssistant}
      >
        🎤
      </button>
      <p className="status-text">
        {connected ? "Listening..." : "Tap the mic to start"}
      </p>
    </div>
  );
};

export default VoiceAssistant;
