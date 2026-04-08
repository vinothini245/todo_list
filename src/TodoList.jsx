import TodoItem from './TodoItem';

function TodoList({ todos, onDelete, onUpdate, onToggleComplete, onOpenModal }) {
  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onDelete={onDelete} onUpdate={onUpdate} onToggleComplete={onToggleComplete} onOpenModal={onOpenModal} />
      ))}
    </ul>
  );
}

export default TodoList;