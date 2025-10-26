import { useItemStore } from '../stores/itemsStore';
import Button from './Button';

export default function ButtonGroup() {
   const secondaryButtons = [
    {
      text: 'Mark all as complete',
      action: useItemStore((state) => state.markAllAsComplete)
    },
    {
      text: 'Mark all as incomplete',
      action: useItemStore((state) => state.markAllAsIncomplete)
    },
    {
      text: 'Reset to initial items',
      action: useItemStore((state) => state.resetToInitialItems)
    },
    {
      text: 'Remove all items',
      action: useItemStore((state) => state.removeAllItems)
    }
  ];

  return (
    <section className='button-group'>
      {secondaryButtons.map((button) => (
        <Button
          key={button.action.toString()}
          text={button.text}
          buttonType='secondary'
          onClick={button.action}
        />
      ))}
    </section>
  );
}
