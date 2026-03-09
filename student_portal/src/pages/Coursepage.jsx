import { Link } from "react-router-dom";

export const courses = [
  {
    id: "1",
    title: "Spring Boot",
    description: "Spring Boot is used to build Java backend applications quickly."
  },
  {
    id: "2",
    title: "React",
    description: "React is a frontend library used to build UI components."
  },
  {
    id: "3",
    title: "DSA",
    description: "Data Structures and Algorithms help solve complex problems efficiently."
  },
  {
    id: "4",
    title: "System Design",
    description: "System design teaches how to design scalable applications."
  },
  {
    id: "5",
    title: "Analysis of Algorithm",
    description: "Analysis of Algorithm studies time and space complexity."
  }
];

function Coursepage(){
  return (
    <>
      <h1>Course Page</h1>

      <nav>
        <li><Link to="/courses/1">Spring Boot</Link></li>
        <li><Link to="/courses/2">React</Link></li>
        <li><Link to="/courses/3">DSA</Link></li>
        <li><Link to="/courses/4">System Design</Link></li>
        <li><Link to="/courses/5">Analysis of Algorithm</Link></li>
      </nav>
    </>
  );
}

export default Coursepage;