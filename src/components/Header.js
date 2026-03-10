import './Header.css';
import {memo, useCallback} from 'react';

const Header = (props) => {
  const handleClick = useCallback(() => {
    props.onHide(true);
  }, [props.onHide]);

  return (
    <div className="header-row">
      <h1>Задачи</h1>
      {/* Кнопка открывает модальное окно */}
      <button className="add-button" onClick={handleClick}>
        <span>+</span> Добавить
      </button>
    </div>
  );
};

export default memo(Header);