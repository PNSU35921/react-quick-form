function SurveySummary(props) {
    return (
      <div>
        <h2 className="mb-6 text-center text-2xl font-bold text-green-600">
          ส่งแบบสำรวจสำเร็จ!
        </h2>
  
        <div className="space-y-4 rounded-lg bg-green-50 p-5">
          <p>
            <strong>ชื่อ: </strong>
            {props.formData.name}
          </p>
  
          <p>
            <strong>อีเมล: </strong>
            {props.formData.email}
          </p>
  
          <p>
            <strong>ภาพยนตร์ที่เลือก: </strong>
            {props.formData.selectedMovie}
          </p>
  
          {props.formData.comment.trim() !== "" && (
            <p>
              <strong>ความคิดเห็น: </strong>
              {props.formData.comment}
            </p>
          )}
        </div>
  
        <button
          type="button"
          onClick={props.onReset}
          className="mt-6 w-full rounded-lg bg-blue-600 p-3 font-medium text-white hover:bg-blue-700"
        >
          เริ่มทำแบบสำรวจใหม่
        </button>
      </div>
    );
  }
  
  export default SurveySummary;