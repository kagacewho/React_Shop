function Button(props) {
  return (
    <button
      className="border border-gray-700 text-gray-700 px-4 py-2 text-sm rounded-md hover:bg-gray-100 transition"
      {...props}
    >
      {props.children}
    </button>
  );
}

export default Button;