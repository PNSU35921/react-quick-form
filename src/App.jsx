import { useState } from "react";
import SurveyForm from "./components/SurveyForm";
import SurveySummary from "./components/SurveySummary";
import { movies } from "./constants/movies";
import { validateForm } from "./utils/validation";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    selectedMovie: "",
    comment: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateForm(formData);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitted(true);
    }
  }

  function handleReset() {
    setFormData({
      name: "",
      email: "",
      selectedMovie: "",
      comment: "",
    });

    setErrors({});
    setIsSubmitted(false);
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow-md">
        <h1 className="mb-2 text-center text-3xl font-bold">
          แบบสำรวจความชอบภาพยนตร์
        </h1>

        <p className="mb-8 text-center text-gray-500">
          ร่วมแบ่งปันภาพยนตร์เรื่องโปรดของคุณ
        </p>

        {isSubmitted ? (
          <SurveySummary
            formData={formData}
            onReset={handleReset}
          />
        ) : (
          <SurveyForm
            movies={movies}
            formData={formData}
            errors={errors}
            onChange={handleChange}
            onSubmit={handleSubmit}
          />
        )}
      </div>
    </div>
  );
}

export default App;