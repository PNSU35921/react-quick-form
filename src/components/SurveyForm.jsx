import TextField from "./TextField";
import RadioGroup from "./RadioGroup";

function SurveyForm(props) {
  return (
    <form onSubmit={props.onSubmit} noValidate>
      <TextField
        label="ชื่อ"
        type="text"
        name="name"
        value={props.formData.name}
        onChange={props.onChange}
        placeholder="กรอกชื่อของคุณ"
        error={props.errors.name}
      />

      <TextField
        label="อีเมล"
        type="email"
        name="email"
        value={props.formData.email}
        onChange={props.onChange}
        placeholder="กรอกอีเมลของคุณ"
        error={props.errors.email}
      />

      <RadioGroup
        movies={props.movies}
        selectedMovie={props.formData.selectedMovie}
        onChange={props.onChange}
        error={props.errors.selectedMovie}
      />

      <div className="mb-5">
        <label
          htmlFor="comment"
          className="block mb-2 font-medium"
        >
          ความคิดเห็นเกี่ยวกับภาพยนตร์
        </label>

        <textarea
          id="comment"
          name="comment"
          value={props.formData.comment}
          onChange={props.onChange}
          placeholder="แสดงความคิดเห็นของคุณ (ไม่บังคับ)"
          rows={4}
          className="w-full rounded-lg border border-gray-300 p-3"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 p-3 font-medium text-white hover:bg-blue-700"
      >
        ส่งแบบสำรวจ
      </button>
    </form>
  );
}

export default SurveyForm;  