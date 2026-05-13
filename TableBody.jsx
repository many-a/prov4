import TableRow from './TableRow.jsx';

const TableBody = ({ body }) => {
  return (
    <tbody>
      {body.map((item, index) => (
        <tr key={`${item['Название']}-${index}`}>
          <TableRow row={Object.values(item)} isHead={false} />
        </tr>
      ))}
    </tbody>
  );
};

export default TableBody;
