import { useState, useRef } from "react";

export default function WordPasteTest() {
  const [html, setHtml] = useState("");
  const [cardId, setCardId] = useState("");
  const [status, setStatus] = useState("");
  const editableRef = useRef<HTMLDivElement>(null);

  // ✅ СОХРАНЕНИЕ ПО ID в том же /api/cards
  const handleSave = async () => {
    if (!cardId || !html.trim()) {
      setStatus("❌ Введи ID и текст!");
      return;
    }

    try {
      const response = await fetch(`http://localhost:3001/api/cards/${cardId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: html })
      });

      if (response.ok) {
        setStatus("✅ СОХРАНЕНО в title карточки!");
      } else {
        setStatus("❌ Ошибка сервера");
      }
    } catch (error) {
      setStatus("❌ Нет связи с сервером");
    }
  };

  return (
    <div className="flex flex-col gap-6 p-6 w-3/4 mx-auto pt-20">
      <h2 className="text-2xl font-bold">Word → БД (title по ID)</h2>

      {/* ID карточки */}
      <div>
        <label className="block text-sm font-medium mb-2">ID карточки:</label>
        <input
          type="number"
          value={cardId}
          onChange={(e) => setCardId(e.target.value)}
          placeholder="1, 2, 3..."
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-[#f5c161]"
        />
      </div>

      <div className="flex flex-col gap-4">
        {/* contentEditable */}
        <div className="flex-1">
          <label className="block text-sm font-medium mb-2">Вставь из Word:</label>
          <div
            ref={editableRef}
            contentEditable
            className="w-full border p-4 min-h-[200px] bg-white rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#f5c161]"
            onInput={(e) => setHtml((e.target as HTMLDivElement).innerHTML)}
            suppressContentEditableWarning={true}
          />
        </div>
        
        {/* КНОПКА */}
        <div className="flex flex-col gap-4">
          <button
            onClick={handleSave}
            disabled={!cardId || !html.trim()}
            className="w-40 p-4 bg-[#f5c161] hover:bg-[#e6b155] disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-bold transition-all duration-200 whitespace-nowrap shadow-lg hover:shadow-xl"
          >
            💾 Сохранить
          </button>
          
          <div className="text-sm text-gray-600">
            Статус: <span className={`font-bold ${status.includes('✅') ? 'text-green-600' : status.includes('❌') ? 'text-red-600' : ''}`}>{status}</span>
          </div>
        </div>
      </div>

      {/* ПРЕДПРОСМОТР */}
      <div>
        <h3 className="text-xl font-bold mb-4">Предпросмотр (в title):</h3>
        <div
          className="prose prose-sm max-w-none border p-6 min-h-[200px] bg-gray-50 rounded-lg shadow-sm"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>

      {/* JSON ДЛЯ PRISMA STUDIO */}
      <details className="p-4 bg-gray-100 rounded-lg border">
        <summary className="cursor-pointer font-medium">📋 JSON для БД</summary>
        <pre className="mt-3 p-4 bg-gray-900 text-green-400 text-sm rounded overflow-auto max-h-40">
          {JSON.stringify({ title: html || "''" }, null, 2)}
        </pre>
      </details>
    </div>
  );
}
