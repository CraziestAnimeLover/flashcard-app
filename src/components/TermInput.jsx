const TermInput = ({ term, onChange, onRemove, canRemove }) => {
  return (
    <div className="flex gap-2 mb-2">
      <input
        type="text"
        placeholder="Term"
        value={term.term}
        onChange={(e) => onChange('term', e.target.value)}
        className="flex-1 p-2 border border-gray-300 rounded-md"
        required
      />
      <input
        type="text"
        placeholder="Definition"
        value={term.definition}
        onChange={(e) => onChange('definition', e.target.value)}
        className="flex-1 p-2 border border-gray-300 rounded-md"
        required
      />
      {canRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
        >
          Remove
        </button>
      )}
    </div>
  );
};

export default TermInput;
