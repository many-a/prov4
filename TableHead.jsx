import TableRow from './TableRow.jsx';

const TableHead = ({ head }) => {
  return (
    <thead>
      <tr>
        <TableRow row={head} isHead={true} />
      </tr>
    </thead>
  );
};

export default TableHead;
