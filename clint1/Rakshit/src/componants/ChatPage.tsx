import { useEffect, useRef, useState } from "react";

export default function ChatPage() {
  const [ws, setWs] = useState<WebSocket | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  function sendmsg() {
    if (ws && ws.readyState === WebSocket.OPEN && inputRef.current) {
      ws.send(inputRef.current.value);
      console.log("Sent:", inputRef.current.value);
      inputRef.current.value = "";
    }
  }

  useEffect(() => {
    const socket = new WebSocket("ws://localhost:8080");
    setWs(socket);
    socket.onmessage = (e) => console.log("Received:", e.data);
    return () => socket.close();
  }, []);

  return (
    <div>
      <input type="text" ref={inputRef} />
      <button onClick={sendmsg}>Send</button>
    </div>
  );
}
