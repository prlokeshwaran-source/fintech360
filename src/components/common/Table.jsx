import '../../styles/components/Table.css';
const labelFor = key => key.replace(/([A-Z])/g, ' $1').replace(/^./, value => value.toUpperCase());
export default function Table({
  rows = [],
  columns,
  rowKey = 'id',
  empty = 'No records found.'
}) {
  const keys = columns || (rows[0] ? Object.keys(rows[0]) : []);
  if (!rows.length) return <div className="empty-state">
    <p>
      {empty}
    </p>
  </div>;
  return <div className="table-wrap">
    <table>
      <thead>
        <tr>
          {keys.map(column => <th key={column}>
            {labelFor(column)}
          </th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => <tr key={row[rowKey] || index}>
          {keys.map(column => <td key={column}>
            {String(row[column] ?? '—')}
          </td>)}
        </tr>)}
      </tbody>
    </table>
  </div>;
}

