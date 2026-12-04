import { useRef, useState } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';

const tags = ['Composição', 'Mixagem', 'Estudo', 'Código'];

const initialItems = [
  { id: 1, text: 'Escrever progressão em Ré menor para o refrão', tag: 'Composição', done: false },
  { id: 2, text: 'Estudar compressão paralela na bateria', tag: 'Mixagem', done: true },
  { id: 3, text: 'Componentizar o catálogo de instrumentais', tag: 'Código', done: false }
];

export default function IdeaBoard() {
  const nextId = useRef(4);
  const [items, setItems] = useState(initialItems);
  const [text, setText] = useState('');
  const [tag, setTag] = useState(tags[0]);

  const doneCount = items.filter((item) => item.done).length;
  const progress = items.length ? Math.round((doneCount / items.length) * 100) : 0;

  const add = (event) => {
    event.preventDefault();
    const clean = text.trim();
    if (!clean) return;
    const id = nextId.current++;
    setItems((prev) => [{ id, text: clean, tag, done: false }, ...prev]);
    setText('');
  };

  const toggle = (id) => setItems((prev) => prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item)));
  const remove = (id) => setItems((prev) => prev.filter((item) => item.id !== id));

  return (
    <div className="board">
      <form className="board-form" onSubmit={add}>
        <label className="field grow">
          <span>Nova ideia ou tarefa</span>
          <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Ex.: gravar o baixo da segunda estrofe" />
        </label>
        <label className="field">
          <span>Categoria</span>
          <select value={tag} onChange={(e) => setTag(e.target.value)}>
            {tags.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </label>
        <button className="btn btn-primary" type="submit" disabled={!text.trim()}>
          <Plus size={18} aria-hidden="true" />
          Adicionar
        </button>
      </form>
      <div className="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow={progress} aria-label="Progresso das tarefas">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <p className="board-count">{doneCount} de {items.length} concluídas</p>
      {items.length === 0 ? (
        <p className="empty">Nenhuma ideia por aqui. Registre a primeira no campo acima.</p>
      ) : (
        <ul className="board-list">
          {items.map((item) => (
            <li key={item.id} className={item.done ? 'board-item is-done' : 'board-item'}>
              <button
                type="button"
                className="check"
                aria-pressed={item.done}
                aria-label={item.done ? `Reabrir: ${item.text}` : `Concluir: ${item.text}`}
                onClick={() => toggle(item.id)}
              >
                {item.done ? <Check size={16} aria-hidden="true" /> : null}
              </button>
              <span className="board-text">{item.text}</span>
              <span className="chip">{item.tag}</span>
              <button type="button" className="icon-btn" aria-label={`Remover: ${item.text}`} onClick={() => remove(item.id)}>
                <Trash2 size={16} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
