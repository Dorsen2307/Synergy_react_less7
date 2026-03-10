import './App.css';
import {useState, useMemo, useCallback, useRef, useEffect} from "react";
import TodoList from "./components/TodoList";
import Header from "./components/Header";
import Info from "./components/Info";
import ModalWindow from "./components/ModalWindow";

function App() {
  const [todos, setTodos] = useState([
    {
      id: 1,
      name: 'Закончить презентацию',
      status: true,
    },
    {
      id: 2,
      name: 'Купить продукты',
      status: true,
    },
    {
      id: 3,
      name: 'Позвонить партнёрам',
      status: false,
    },
    {
      id: 4,
      name: 'Забронировать отель',
      status: false,
    },
  ]);
  // Статус видимости окна
  const [isModalVisible, setIsModalVisible] = useState(false);
  // useRef для хранения ссылки на модальное окно
  const modalRef = useRef(null);

  // Очистка ссылки при размонтировании
  useEffect(() => {
    return () => {
      modalRef.current = null;
    };
  }, []);


  const handleModalVisible = useCallback((value) => {
    setIsModalVisible(value);
  }, []);

  const handleAddTodo = useCallback((name) => {
    if (!name.trim()) return; // Не добавляем пустые задачи

    const newTodo = {
      id: todos.length + 1,
      name: name,
      status: false,
    };

    setTodos(todos => [...todos, newTodo]);
    setIsModalVisible(false);
  }, []);

  // useMemo для оптимизации отображения списка задач
  const memoizedTodoList = useMemo(() => {
    return <TodoList todoList={todos} />;
  }, [todos]); // Пересоздается только при изменении todos

  return (
    <div className="todo-card">
      <Header onHide = {handleModalVisible} />
      {memoizedTodoList}
      <Info count = {todos.length} />
      <ModalWindow
        ref = {modalRef} // Передаем ref в модальное окно
        show = {isModalVisible}
        onHide = {handleModalVisible}
        onAdd = {handleAddTodo}
      />
    </div>
  );
}

export default App;
