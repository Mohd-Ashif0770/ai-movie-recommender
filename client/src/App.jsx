import { useEffect, useState } from "react";
import { checkHealth } from "./services/api";

function App() {
  const [status, setStatus] = useState("Connecting...");
  const [connected, setConnected] = useState(false);

  const verifyBackend = async () => {
    try {
      const data = await checkHealth();

      setStatus(data.message);
      setConnected(data.success);
    } catch (error) {
      setStatus("Backend connection failed");
      setConnected(false);

      console.error(error.message);
    }
  };

  useEffect(() => {
    verifyBackend();
  }, []);

  return (
    <main className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center gap-6">
      <h1 className="text-4xl font-bold">
        AI Movie Recommender
      </h1>

      <p className="text-zinc-400">
        Discover movies through semantic search.
      </p>

      <p className={connected ? "text-green-400" : "text-zinc-400"}>
        {status}
      </p>
    </main>
  );
}

export default App;