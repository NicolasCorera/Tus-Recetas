import { useEffect, useRef } from 'react';
import Button from '../Button/Button.jsx';
import Icon from '../Icon/Icon.jsx';
import { formatNumber } from '../../utils/text.js';
import styles from './ListEditor.module.css';

export default function ListEditor({ id, value, onChange, invalid, numbered = false, itemLabel, addLabel }) {
  const fieldRefs = useRef([]);
  const pendingFocus = useRef(null);
  const items = value === '' ? [''] : value.split('\n');

  useEffect(() => {
    fieldRefs.current.forEach((field) => {
      if (!field) return;
      field.style.height = 'auto';
      field.style.height = `${field.scrollHeight}px`;
    });
    if (pendingFocus.current !== null) {
      fieldRefs.current[pendingFocus.current]?.focus();
      pendingFocus.current = null;
    }
  });

  function updateItems(nextItems) {
    onChange(nextItems.join('\n'));
  }

  function handleItemChange(index, event) {
    const nextItems = [...items];
    nextItems[index] = event.target.value.replace(/\n/g, ' ');
    updateItems(nextItems);
  }

  function handleAdd() {
    updateItems([...items, '']);
  }

  function handleRemove(index) {
    const nextItems = items.filter((_, itemIndex) => itemIndex !== index);
    pendingFocus.current = Math.max(0, index - 1);
    updateItems(nextItems);
  }

  function handleKeyDown(index, event) {
    if (event.key === 'Enter') {
      event.preventDefault();
      const nextItems = [...items];
      nextItems.splice(index + 1, 0, '');
      pendingFocus.current = index + 1;
      updateItems(nextItems);
    }
    if (event.key === 'Backspace' && items[index] === '' && items.length > 1) {
      event.preventDefault();
      const nextItems = items.filter((_, itemIndex) => itemIndex !== index);
      pendingFocus.current = Math.max(0, index - 1);
      updateItems(nextItems);
    }
  }

  return (
    <>
    <ol className={styles.items}>
      {items.map((item, index) => (
        <li key={index} className={styles.item}>
          {numbered ? (
            <span className={styles.number}>{formatNumber(index)}</span>
          ) : (
            <span className={styles.bullet} aria-hidden="true" />
          )}
          <textarea
            id={index === 0 ? id : undefined}
            ref={(node) => {
              fieldRefs.current[index] = node;
            }}
            rows="1"
            value={item}
            onChange={(event) => handleItemChange(index, event)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            aria-label={`${itemLabel} ${index + 1}`}
            aria-invalid={invalid}
            className={styles.field}
          />
          {items.length > 1 && (
            <button
              type="button"
              onClick={() => handleRemove(index)}
              aria-label={`Quitar ${itemLabel.toLowerCase()} ${index + 1}`}
              className={styles.remove}
            >
              <Icon name="close" />
            </button>
          )}
        </li>
      ))}
    </ol>
    <div>
      <Button variant="ghost" size="small" icon="add" onClick={handleAdd}>{addLabel}</Button>
    </div>
    </>
  );
}
