function RadioGroup(props) {
    return (
      <div className="mb-5">
        <h2 className="mb-3 font-medium">
          เลือกหนังที่คุณชอบ
          <span className="text-red-500"> *</span>
        </h2>
  
        <div className="space-y-3">
          {props.movies.map((movie) => {
            return (
              <label
                key={movie.title}
                className="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-300 p-4"
              >
                <input
                  type="radio"
                  name="selectedMovie"
                  value={movie.title}
                  checked={props.selectedMovie === movie.title}
                  onChange={props.onChange}
                  className="h-4 w-4"
                />
  
                <div>
                  <p className="font-medium">
                    {movie.title} ({movie.year})
                  </p>
  
                  <p className="text-sm text-gray-500">
                    ผู้กำกับ: {movie.director}
                  </p>
                </div>
              </label>
            );
          })}
        </div>
  
        {props.error && (
          <p className="mt-1 text-sm text-red-500">
            {props.error}
          </p>
        )}
      </div>
    );
  }
  
  export default RadioGroup;