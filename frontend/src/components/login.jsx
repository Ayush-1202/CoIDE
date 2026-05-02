import React from 'react';
import { useSocket } from '../providers/Socket';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const { socket } = useSocket();
  const navigate = useNavigate();

  const [username, setUsername] = React.useState('');
  const [room, setRoom] = React.useState('');
  const [copied, setCopied] = React.useState(false);

  const generateRoom = () => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let roomNumber = '';
    const length = 6;
    for (let i = 0; i < length; i++) {
      roomNumber += characters[Math.floor(Math.random() * characters.length)];
    }
    setRoom(roomNumber);
    setCopied(false);
  };

  const copyRoom = async () => {
    try {
      await navigator.clipboard.writeText(room);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // ignore
    }
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (!username.trim() || !room.trim()) {
      alert('Both fields are required');
      return;
    }

    socket?.emit('join-room', { username: username.trim(), roomId: room.trim() });
    navigate(`/room/${room}`, { state: { roomId: room, username: username.trim() } });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 p-6">
      <div className="max-w-md w-full bg-[rgba(255,255,255,0.03)] backdrop-blur-md border border-blue-700/40 rounded-2xl shadow-2xl p-8">
        <div className="flex flex-col items-center gap-3">
          <div className="relative">
            <img
              src="/CoIDE_Logo.png"
              alt="CoIDE Logo"
              className="w-20 h-20 rounded-2xl shadow-lg ring-1 ring-white/10"
            />
          </div>

          <h1 className="text-3xl font-extrabold text-white">CoIDE</h1>
          <p className="text-sm text-blue-100/80 text-center">Collaborative coding rooms — join or create a private session</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Username"
              onChange={(e) => setUsername(e.target.value)}
              value={username}
              className="w-full pl-12 pr-4 py-3 rounded-full bg-white/5 text-white placeholder:text-blue-100/60 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <div className="absolute left-3 top-1/2 -translate-y-1/2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-200/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5.121 17.804A9 9 0 1118.88 6.196 9 9 0 015.12 17.804z" />
              </svg>
            </div>
          </div>

          <div className="relative">
            <input
              type="text"
              placeholder="Room Number"
              onChange={(e) => setRoom(e.target.value)}
              value={room}
              className="w-full pl-12 pr-20 py-3 rounded-full bg-white/5 text-white placeholder:text-blue-100/60 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <div className="absolute left-3 top-1/2 -translate-y-1/2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-200/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7v10a4 4 0 004 4h10a4 4 0 004-4V7" />
              </svg>
            </div>

            <div className="absolute right-2 top-1/2 -translate-y-1/2">
              <button
                type="button"
                onClick={copyRoom}
                className="bg-white/6 hover:bg-white/8 text-white text-xs py-1 px-3 rounded-full font-medium"
                disabled={!room}
              >
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <button
              type="submit"
              className="w-64 py-3 rounded-full bg-gradient-to-r from-orange-400 to-yellow-400 text-blue-900 font-bold shadow-lg hover:brightness-105"
            >
              JOIN ROOM
            </button>
          </div>

          <div className="text-center text-sm text-blue-100/60">
            <span>Don't have a room?</span>
            <button type="button" onClick={generateRoom} className="ml-2 underline">
              Generate one
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}