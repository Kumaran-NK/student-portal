import { useParams } from "react-router-dom";
import { courses } from "./Coursepage";

function CourseDetails() {

  const { id } = useParams();

  const course = courses.find((c) => c.id === id);

  return (
    <div>
      <h1>{course.title}</h1>
      <p>{course.description}</p>
    </div>
  );
}

export default CourseDetails;