import './TodoList.css';
import {useMemo, memo} from "react";

const TodoList = (props) => {
  const {todoList} = props;

  const renderedItems = useMemo(() => {
    return todoList.map((item) => (
      <li className="todo-item" key={item.id}>
        <span className="todo-title">{item.name}</span>
        <span className={`status-badge ${item.status ? '' : 'inactive'}`}>
          {item.status ? 'активно' : 'не активно'}
        </span>
      </li>
    ));
  }, [todoList]);

  return (
    <ul className="todo-list">
      {renderedItems}
    </ul>
  );
};

export default memo(TodoList);