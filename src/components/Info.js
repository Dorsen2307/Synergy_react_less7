import './Info.css';
import {memo, useMemo} from "react";

const Info = (props) => {
  const infoText = useMemo(() => {
    return `• Задач: ${props.count} • Нажмите «Добавить» чтобы увидеть окно`;
  }, [props.count]);

  return (
    <div className="todo-note">
      {infoText}
    </div>
  );
};

export default memo(Info);