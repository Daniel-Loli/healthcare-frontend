export default function TypingLoader() {
  return (
    <div className="flex items-center gap-2 p-4 bg-white rounded-xl shadow max-w-xs">
      <div className="flex gap-1">
        <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></span>
        <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:0.15s]"></span>
        <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:0.3s]"></span>
      </div>
      <span className="text-gray-500 text-sm">La IA está respondiendo...</span>
    </div>
  );
}
