function TextField(props) {
    return (
      <div className="mb-5">
        <label
          htmlFor={props.name}
          className="block mb-2 font-medium"
        >
          {props.label}
          <span className="text-red-500"> *</span>
        </label>
  
        <input
          id={props.name}
          type={props.type}
          name={props.name}
          value={props.value}
          onChange={props.onChange}
          placeholder={props.placeholder}
          className="w-full rounded-lg border border-gray-300 p-3"
        />
  
        {props.error && (
          <p className="mt-1 text-sm text-red-500">
            {props.error}
          </p>
        )}
      </div>
    );
  }
  
  export default TextField;