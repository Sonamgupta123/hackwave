import React from "react";
import "./Home.css";
// import '../AIChatComponent/AIChat';
import AIChat from "../AIChatComponent/AIChat";


const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>Your Smart Voice Assistant for Municipal Services</h1>
          <button className="start-btn">Start Now</button>
        </div>
        <div className="hero-img">
  <img src="/assets/image/demo2.jpeg" alt="Demo Illustration" />
</div>
      </section>
    <h2>Our Services:</h2>
      {/* Features */}
      <section className="features">
        <div className="card">
          <div className="icon">🎤</div>
          <h3>Voice Assistant</h3>
          <p>Ask in your language</p>
        </div>
        <div className="card">
          <div className="icon">💬</div>
          <h3>Text Queries</h3>
          <p>Type complaints easily</p>
        </div>
        <div className="card">
          <div className="icon">⏰</div>
          <h3>24/7 Help</h3>
          <p>Quick municipal updates</p>
        </div>
        <div className="card">
          <div className="icon">♿</div>
          <h3>Accessibility</h3>
          <p>Supports audio feedback</p>
        </div>
      </section>
{/* about */}
     
<section className="about">
  <div className="about-content">
    {/* Left Side: Text */}
    <div className="about-text">
      <h2>About Us</h2>
      <p>
        Our Municipal Services AI Assistant is designed to make it easier 
        for citizens to interact with local government services. 
        From registering complaints to getting updates on public facilities, 
        our assistant ensures quick, simple, and accessible communication.
      </p>
      <p>
        With voice and text support, we are committed to making municipal 
        services more inclusive and user-friendly for everyone.
      </p>
    </div>

    {/* Right Side: Image */}
    <div className="about-img">
      <img src="/assets/image/ai.jpeg" alt=" Illustration" />
    </div>
  </div>
     <AIChat />
</section>


       <div id="last">
      <h1>Welcome to Municipal Services</h1>
       <AIChat />
    </div>
 
    </div> 
    
  );
};

export default Home;

