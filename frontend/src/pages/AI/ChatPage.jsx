import { useState } from "react";
import ChatBot from "../../components/ui/ChatBot";
import PageLayout from "../../components/layout/PageLayout";

const ChatPage = () => {
  const [messages, setMessages] = useState([
    {
      type: "bot",
      text: "Kia ora! I'm here to help you discover how awesome Z Energy is! From finding your perfect station to exploring our services, I've got you covered. What would you like to know?",
    },
  ]);

  return (
    <PageLayout>
      <div className="chat-page">
        {/* Add Figma Page 1 structure here */}
        <div className="mascot-section">{/* Z Energy mascot */}</div>

        <div className="chat-section">
          <ChatBot messages={messages} setMessages={setMessages} />
        </div>

        <div className="social-links">
          {/* Instagram, Facebook, TikTok, YouTube icons */}
        </div>
      </div>
    </PageLayout>
  );
};

export default ChatPage;