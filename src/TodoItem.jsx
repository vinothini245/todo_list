import { useState } from 'react';

function TodoItem({ todo, onDelete, onUpdate, onToggleComplete, onOpenModal }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleUpdate = () => {
    if (editText.trim()) {
      onUpdate(todo.id, editText.trim());
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <li className="todo-item editing">
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          className="edit-input"
          autoFocus
        />
        <button onClick={handleUpdate} className="update-btn">Update</button>
        <button onClick={handleCancel} className="cancel-btn">Cancel</button>
      </li>
    );
  }

  return (
    <li
      className={`todo-item ${todo.completed ? 'completed' : ''}`}
      onClick={() => onOpenModal(todo)}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggleComplete(todo.id)}
        className="todo-checkbox"
        onClick={(e) => e.stopPropagation()}
      />
      <span className="todo-text">{todo.text}</span>
      <div className="button-group" onClick={(e) => e.stopPropagation()}>
        <button onClick={() => setIsEditing(true)} className="edit-btn">Edit</button>
        <button onClick={() => onDelete(todo.id)} className="delete-btn">Delete</button>
      </div>
    </li>
  );
}

export default TodoItem;