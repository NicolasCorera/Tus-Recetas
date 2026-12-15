import { useId, useState } from 'react';
import Icon from '../Icon/Icon.jsx';
import styles from './SearchBar.module.css';

export default function SearchBar({ initialValue = '', onSearch }) {
  const [value, setValue] = useState(initialValue);
  const inputId = useId();

  function handleChange(event) {
    setValue(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSearch(value.trim());
  }

  return (
    <form role="search" onSubmit={handleSubmit} className={styles.form}>
      <label htmlFor={inputId}>Buscar receta</label>
      <input id={inputId} type="search" value={value} onChange={handleChange} />
      <button type="submit"><Icon name="search" /> Buscar</button>
    </form>
  );
}
