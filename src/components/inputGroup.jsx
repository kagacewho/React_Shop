function InputGroup(props) {
  const { labelName = '', isError = false } = props;

  return (
    <div className="flex flex-col gap-2">
      <label className={`text-sm font-medium ${isError ? 'text-red-500' : 'text-gray-700'}`}>
        {labelName}
      </label>
      <input
        {...props}
        className={`w-full px-5 py-4 text-base border ${isError ? 'border-red-500' : 'border-gray-300'} rounded-2xl focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all placeholder-gray-400`}
      />
    </div>
  );
}

export default InputGroup;