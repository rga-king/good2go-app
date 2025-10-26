import { useMemo } from 'react';
import { useItemStore } from '../stores/itemsStore.js';
import Select from 'react-select';
import EmptyView from './EmptyView.jsx';
import { sortingOptions } from '../lib/constants.js';

function getSortedItems(items, sortKey) {
  return [...items].sort((a, b) => {
    if (sortKey === 'packed') {
      return b.packed - a.packed;
    }
    if (sortKey === 'unpacked') {
      return a.packed - b.packed;
    }
    return;
  });
}

export default function ItemList() {
  const items = useItemStore((state) => state.items);
  const deleteItem = useItemStore((state) => state.deleteItem);
  const toggleItem = useItemStore((state) => state.toggleItem);
  const sortBy = useItemStore((state) => state.sortBy);
  const setSortBy = useItemStore((state) => state.updateSortBy);
  const sortByValue = sortingOptions.find(
    (option) => option.value === sortBy.value
  );
  const sortedItems = useMemo(
    () => getSortedItems(items, sortBy.value),
    [items, sortBy]
  );

  return (
    <ul className='item-list'>
      {items.length === 0 && <EmptyView />}
      {items.length > 0 && (
        <section className='sorting'>
          <Select
            options={sortingOptions}
            value={sortByValue}
            onChange={(option) => setSortBy(option)}
          />
        </section>
      )}
      {sortedItems.map((item) => (
        <Item
          key={item.id}
          item={item}
          onDeleteItem={deleteItem}
          onToggleItem={toggleItem}
        />
      ))}
    </ul>
  );
}

function Item({ item, onDeleteItem, onToggleItem }) {
  return (
    <li className='item'>
      <label>
        <input
          checked={item.packed}
          type='checkbox'
          onChange={() => onToggleItem(item.id)}
        />
        {item.name}
      </label>
      <button type='button' onClick={() => onDeleteItem(item.id)}>
        ❌
      </button>
    </li>
  );
}
