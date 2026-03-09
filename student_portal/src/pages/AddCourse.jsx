import { useState } from "react";

function AddCourse() {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [courses, setCourses] = useState([]);

  const handleAdd = () => {

    if (!title || !description) {
      alert("Enter course details");
      return;
    }

    const newCourse = {
      id: Date.now(),
      title: title,
      description: description
    };

    setCourses([...courses, newCourse]);

    setTitle("");
    setDescription("");
  };

  return (
    <div>

      <h2>Add Course</h2>

      <input
        type="text"
        placeholder="Course Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Course Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br /><br />

      <button onClick={handleAdd}>Add Course</button>

      <h3>Added Courses</h3>

      <ul>
        {courses.map((course) => (
          <li key={course.id}>
            <b>{course.title}</b> - {course.description}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default AddCourse;