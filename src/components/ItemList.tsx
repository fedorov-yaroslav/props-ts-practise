interface ListItem {
  id: number;
  text: string;
  isDone?: boolean;
}

interface ItemListProps {
  title: string;
  items: ListItem[];
  emptyText?: string;
}

export const ItemList = ({
  title,
  items,
  emptyText = "Нет данных",
}: ItemListProps) => {
  return (
    <>
      <h3>{title}</h3>
      {items.length > 0 && (
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              {item.text}
              {item.isDone && "✅"}
            </li>
          ))}
        </ul>
      )}
      {items.length === 0 && <p>{emptyText}</p>}
    </>
  );
};
