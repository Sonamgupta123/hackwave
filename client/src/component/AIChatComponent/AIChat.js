// src/components/AssistantWidget.jsx
import { useEffect, useState } from "react";
import Vapi from "@vapi-ai/web";
// import './AIChat.css';

const AIChat = () => {
  const [vapi, setVapi] = useState(null);
  const [connected, setConnected] = useState(false);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const vapiInstance = new Vapi("821a2c08-3f11-41e0-8b5b-4db90e3cbafd");
    setVapi(vapiInstance);

    // Listen for messages and call state
    vapiInstance.on("call-start", () => setConnected(true));
    vapiInstance.on("call-end", () => setConnected(false));
    vapiInstance.on("message", (msg) => {
  console.log("RAW MESSAGE:", msg);

  // Agar msg me content hai tabhi add karo
  const text = msg.transcript || msg.content;
  if (text) {
    setMessages((prev) => [...prev, { role: msg.role, content: text }]);
  }
});


    return () => {
      vapiInstance.stop(); // Cleanup on unmount
    };
  }, []);

  const handleStart = () => {
    vapi.start("82b77caf-aaca-4557-9ff9-c5f1bb868794");

     setTimeout(() => {
    vapi.send({
      role: "user",
      type: "message",
      content: "Say: 'Namaste! Main aapka AI Assistant hoon. Kripya apni samasya batayein.'",
    });
  }, 1000); 
  };

  const handleStop = () => {
    vapi.stop();
  };

  return (
    <div style={{ position: 'fixed', bottom: 20, right: 20,height:200,width:200  }}>
      {!connected ? (
        <button onClick={handleStart}
        style={{height:200,width:200 ,background:('#B43AA6'),borderRadius: '50%'}}>Start Assistant</button>
      ) : (
        <div>
          <button onClick={handleStop}
          style={{height:200,width:200 ,background:('#FCB045'),borderRadius: '50%'}}>Stop Assistant</button>
          <div style={{ maxHeight: 200, overflowY: 'auto' }}>
            {messages.map((msg, idx) => (
              <div key={idx} style={{ textAlign: msg.role === 'user' ? 'right' : 'left' }}>
                <span style={{
                  background: msg.role === 'user' ? '#d1e7dd' : '#f8d7da',
                  padding: '5px 10px',
                  borderRadius: '8px',
                  display: 'inline-block',
                  margin: '2px 0'
                }}>
                   {msg.content}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AIChat;