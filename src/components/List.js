const List = () => {
  const items = [
    {
      id: 1,
      name: 'Lulu',
    },
    {
      id: 2,
      name: 'Bigood',
    },
    {
      id: 3,
      name: 'Duda',
    },
  ];
  return (
    <div>
      {items.map((item) => (
        <p key={item.id}>
          {item.id} = {item.name}
        </p>
      ))}
    </div>
  );
};

export default List;
