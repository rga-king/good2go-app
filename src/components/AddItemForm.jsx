import { useState, useRef } from 'react';
import { useItemStore } from '../stores/itemsStore.js';
import Button from './Button.jsx';

export default function AddItemForm() {
  const addItem = useItemStore((state) => state.addItem);
  const [itemText, setItemText] = useState('');
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (itemText === '') {
      inputRef.current.focus();
      return;
    }

    addItem(itemText);
    setItemText('');
    inputRef.current.focus();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add item</h2>
      <input
        ref={inputRef}
        value={itemText}
        onChange={(e) => setItemText(e.target.value)}
        autoFocus
      />
      <Button text='Add to list' />
    </form>
  );
}
