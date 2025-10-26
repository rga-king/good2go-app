import { useItemStore } from '../stores/itemsStore.js';

export default function Counter() {
  const items = useItemStore((state) => state.items);
  console.log('items ==>, ', items);
  const count = items.filter((item) => item.packed).length;
  const total = items.length;

  return (
    <p>
      <b>{count}</b> / {total} items packed
    </p>
  );
}
