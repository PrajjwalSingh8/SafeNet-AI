import { useState } from "react";

function ChatBot() {

  const [messages, setMessages] = useState([
    {
      sender: "AI",
      text: "👋 Hello! I am SafeNet AI Assistant.\nHow can I help you today?"
    }
  ]);

  const [input, setInput] = useState("");

  const getReply = (msg) => {

    msg = msg.toLowerCase();

    if(msg.includes("otp"))
      return "⚠️ Never share your OTP with anyone.";

    if(msg.includes("password"))
      return "🔐 Use 12+ characters with symbols and numbers.";

    if(msg.includes("phishing"))
      return "🌐 Always verify the website URL before login.";

    if(msg.includes("upi"))
      return "💳 Never approve unknown UPI Collect Requests.";

    if(msg.includes("bank"))
      return "🏦 Banks never ask for OTP or PIN.";

    if(msg.includes("scam"))
      return "🛡️ Avoid unknown links and suspicious offers.";

    if(msg.includes("hello") || msg.includes("hi"))
      return "😊 Hello! How can I help you?";

    return "🤖 Sorry, I understand only cyber security questions.";
  };

  const sendMessage = () => {

    if(input.trim()==="") return;

    const userMessage = {
      sender:"You",
      text:input
    };

    const aiMessage = {
      sender:"AI",
      text:getReply(input)
    };

    setMessages([...messages,userMessage,aiMessage]);

    setInput("");
  };

  return (

    <div
      style={{
        maxWidth:"700px",
        margin:"40px auto",
        padding:"20px"
      }}
    >

      <h1>🤖 SafeNet AI Assistant</h1>

      <div
        style={{
          height:"450px",
          overflowY:"auto",
          border:"1px solid gray",
          padding:"15px",
          borderRadius:"10px",
          marginBottom:"20px"
        }}
      >

        {messages.map((msg,index)=>(
          <div key={index} style={{marginBottom:"15px"}}>

            <b>{msg.sender} :</b>

            <p>{msg.text}</p>

          </div>
        ))}

      </div>

      <input

        value={input}

        onChange={(e)=>setInput(e.target.value)}

        placeholder="Ask about OTP, Scam, UPI..."

        style={{
          width:"75%",
          padding:"12px"
        }}

      />

      <button
        onClick={sendMessage}
        style={{
          padding:"12px 20px",
          marginLeft:"10px"
        }}
      >

        Send

      </button>

    </div>

  );

}

export default ChatBot;