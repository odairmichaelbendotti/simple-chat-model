import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

export default function ChatLogin() {
  const [selectedRoom, setSelectedRoom] = useState(0);
  const navigate = useNavigate();

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!selectedRoom) {
      toast.error("Por favor, selecione uma sala para entrar.");
      return;
    }
    navigate("/chat");
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          💬 Chat WebSocket
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nome
            </label>
            <input
              type="text"
              name="name"
              placeholder="Digite seu nome"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Escolha a sala
            </label>
            <div className="grid grid-cols-5 gap-2">
              {[1, 2, 3, 4, 5].map((room) => (
                <label key={room} className="cursor-pointer">
                  <input
                    type="radio"
                    name="room"
                    value={room}
                    defaultChecked={room === selectedRoom}
                    onClick={() => setSelectedRoom(room)}
                    className="peer hidden"
                  />
                  <div className="py-3 rounded-lg font-semibold text-center transition-all bg-gray-200 text-gray-700 hover:bg-gray-300 peer-checked:bg-blue-500 peer-checked:text-white peer-checked:shadow-lg peer-checked:scale-105">
                    {room}
                  </div>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-linear-to-br from-blue-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all"
          >
            Entrar no Chat
          </button>
        </form>
      </div>
    </div>
  );
}
