import RecordRow from './RecordRow';
 
const RecordList = ({ records, onView, activeId, mode }) => {
  if (records.length === 0) return null;
 
  return (
    <div className="rl-wrapper">
      <h2 className="rl-heading">Records ({records.length})</h2>
      <div className="rl-list">
        {records.map((record) => (
          <RecordRow
            key={record.id}
            record={record}
            onView={onView}
            isActive={record.id === activeId && mode !== 'create'}
          />
        ))}
      </div>
    </div>
  );
};
 
export default RecordList;
 