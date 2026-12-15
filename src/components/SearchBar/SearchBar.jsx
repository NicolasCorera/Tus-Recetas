import { useId, useRef, useState } from 'react';
import Icon from '../Icon/Icon.jsx';
import styles from './SearchBar.module.css';

export default function SearchBar({ initialValue = '', onSearch }) {
  const [value, setValue] = useState(initialValue);
  const inputId = useId();
  const inputRef = useRef(null);

  function handleChange(event) {
    setValue(event.target.value);
    onSearch(event.target.value.trim());
  }

  function handleClear() {
    setValue('');
    onSearch('');
    inputRef.current.focus();
  }

  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <form role="search" onSubmit={handleSubmit} className={styles.form}>
      <label htmlFor={inputId} className={styles.label}>Buscar receta</label>
      <div className={styles.field}>
        <Icon name="search" />
        <input ref={inputRef} id={inputId} type="search" placeholder="Buscar receta" value={value} onChange={handleChange} className={styles.input} />
        {value && (
          <button type="button" onClick={handleClear} aria-label="Borrar búsqueda" className={styles.clear}>
            <Icon name="close" />
          </button>
        )}
      </div>
    </form>
  );
}
