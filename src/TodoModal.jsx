import './TodoModal.css';

function TodoModal({ todo, onClose, onUpdate, onDelete }) {
  const handleUpdate = (e) => {
    const newText = e.target.value;
    onUpdate(todo.id, newText);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        
        <div className="modal-content">
          <h2>Todo Details</h2>
          
          <div className="modal-field">
            <label>Task</label>
            <textarea
              value={todo.text}
              onChange={handleUpdate}
              className="modal-textarea"
            />
          </div>

          <div className="modal-status">
            <label>Status: <strong>{todo.completed ? '✓ Completed' : 'Pending'}</strong></label>
          </div>

          <div className="modal-actions">
            <button onClick={() => onDelete(todo.id)} className="modal-delete">
              Delete
            </button>
            <button onClick={onClose} className="modal-done">
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TodoModal;
