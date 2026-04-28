import { useState, useEffect } from "react";

const Welcome = () => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div
      style={{
        backgroundColor: "#111",
        color: "#f5f5f5",
        padding: "15px",
        borderRadius: "10px",
        borderLeft: "4px solid #facc15",
        textAlign: "center",
      }}
    >
      Benvenuto nel sito E-Books
    </div>
  );
};

export default Welcome;
