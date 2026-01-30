import { useState } from "react";

export default function ChatRoom() {
  const [isConnected, setIsConnected] = useState(false);

  const [messages, setMessage] = useState([
    { id: 1, type: "user", text: "Dá uma moral", user: "Odair" },
    {
      id: 2,
      type: "friend",
      text: "Inscreva-se no canal @devodair",
      user: "Odair",
    },
  ]);

  function handleSubmit() {
    alert("Olá");
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <div className="bg-linear-to-r from-blue-500 to-purple-600 text-white p-4 shadow-lg">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold">Sala 2</h2>
            <p className="text-sm opacity-90">35 online</p>
          </div>
          <div className="text-right">
            <p className="font-semibold">Odair</p>
            <p className="text-sm opacity-90">odair@email.com</p>
            <button className="mt-2 bg-white text-blue-600 px-4 py-1 rounded-full text-sm hover:bg-gray-100 transition-colors">
              Sair
            </button>
          </div>
        </div>
      </div>

      {/* Status de Conexão */}
      <div className="bg-white border-b border-gray-200 px-4 py-2">
        <div className="max-w-4xl mx-auto flex items-center gap-2">
          <div
            className={`w-2 h-2 rounded-full ${isConnected ? "bg-green-500" : "bg-red-500"}`}
          ></div>
          <span className="text-sm text-gray-600">
            {isConnected ? "Conectado" : "Desconectado"}
          </span>
        </div>
      </div>

      {/* Mensagens */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="max-w-4xl mx-auto space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.type === "system" ? (
                <div className="bg-gray-200 text-gray-700 px-4 py-2 rounded-full text-sm">
                  {msg.text}
                </div>
              ) : (
                <div
                  className={`max-w-xs lg:max-w-md ${msg.type === "user" ? "text-right" : "text-left"}`}
                >
                  <div className="text-xs text-gray-500 mb-1">
                    {msg.type === "user" ? "Você" : msg.user} •{" "}
                    {/* {formatTime(msg.timestamp)} */}
                  </div>
                  <div
                    className={`inline-block px-4 py-2 rounded-lg ${
                      msg.type === "user"
                        ? "bg-blue-500 text-white"
                        : "bg-white text-gray-800 border border-gray-200"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              )}
            </div>
          ))}
          {/* <div ref={messagesEndRef} /> */}
        </div>
      </div>

      {/* Input de Mensagem */}
      <div className="bg-white border-t border-gray-200 p-4">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
          <div className="flex gap-2">
            <input
              type="text"
              name="message"
              placeholder="Digite sua mensagem..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              disabled={!isConnected}
              autoComplete="off"
            />
            <button
              type="submit"
              disabled={!isConnected}
              className="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              Enviar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
