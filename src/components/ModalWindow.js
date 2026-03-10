import { useState, useCallback, forwardRef, useEffect } from 'react';
import './ModalWindow.css';

const ModalWindow = forwardRef((props, ref) => {
  const [inputName, setInputName] = useState('');

  const handleAdd = useCallback(() => {
    if (inputName.trim()) {
      props.onAdd(inputName);
      setInputName('');
    }
  }, [inputName, props.onAdd]);

  const handleCancel= useCallback(() => {
    props.onHide(false);
    setInputName('');
  }, [props.onHide]);

  const handleInputChange = useCallback((e) => {
    setInputName(e.target.value);
  }, []);

  // Обработка клавиши ESC
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && props.show) {
        handleCancel();
      }
    };

    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [props.show, handleCancel]);

  return (
      <div
        className={`modal-overlay ${props.show ? 'show-modal' : ''}`}
        ref={ref}
        onClick={handleCancel}
      >
      <div className="modal-window" onClick={(e) => e.stopPropagation()}>
        <h2>Новая задача</h2>

        <div className="task-form">
          <div className="field">
            <label htmlFor="task-title">Название</label>
            <input
              type="text"
              id="task-title"
              placeholder="Например, выучить английский"
              value={inputName}
              onChange={handleInputChange}
              autoFocus={props.show} // Автофокус при открытии
            />
          </div>

          <div className="modal-actions">
            {/* кнопка отмена (закрывает модалку) */}
            <button
              className="modal-btn cancel"
              onClick={handleCancel}
            >
              Отмена
            </button>
            {/* кнопка добавить (просто кнопка, без логики) */}
            <button
              className="modal-btn add"
              onClick={handleAdd}
            >
              Добавить
            </button>
          </div>
        </div>

        {/* маленькая подсказка */}
        <p className="modal-info">
          Нажмите ESC или "Отмена" для закрытия
        </p>
      </div>
    </div>
  );
});

export default ModalWindow;