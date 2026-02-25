import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import { useEffect, useState } from "react";

export default function App() {
  const [courses, setCourses] = useState([]);
  const [credentials, setCredentials] = useState([{
    email: "ritikasinha508@gmail.com",
    password: "ritika@0601"
  }]);

  useEffect(() => {
    setCourses([{
      _id: "1",
      title: "C# Programming for Beginners",
      description: "C# is in high demand for enterprise, web, and game development roles.This course equips you with the skills employers are looking for. You’ll learn core C# concepts, object-oriented programming, and practical coding techniques to build robust applications. By the end, you’ll be ready to solve interview problems, work on real-world projects, and advance your career as a C# developer.",
      videoUrl:"https://www.youtube.com/embed/gfkTfcpWqAY?si=Mq3UIZHUIR8-q1Qm",
      img: "https://demo6.mkcl.org/user/pages/images/courses/KLiC-C-Sharp-Programming-2024.jpg",
    },
    {
      _id: "2",
      title: "Java Programming for Beginners",
      description: "Java is a core programming language taught in colleges and universities and is essential for building strong computer science fundamentals.This course is designed to help college students understand Java concepts clearly—from basics like data types and loops to object-oriented programming and problem solving. With practical examples and structured learning, this course will help you perform better in exams, lab work, and technical interviews while building a solid foundation for advanced subjects.",
      videoUrl:"https://www.youtube.com/embed/UmnCZ7-9yDY?si=ikTuHOg2yHK1Fs9l",
      img: "https://miro.medium.com/v2/resize:fit:1200/1*8ViF9tAKb6JMa_1eRlNCBQ.jpeg"
    },{
      _id: "3",
      title: "Python Programming for Beginners",
      description: "Python is in high demand across software development, data science, and automation roles.This course equips you with the skills employers look for: core Python programming, problem-solving, and practical application development. By the end, you’ll be ready for coding interviews, projects, and career growth in Python-related roles.",
      videoUrl:"https://www.youtube.com/embed/kqtD5dpn9C8?si=1IumO6goybODeDUW",
      img: "https://mir-s3-cdn-cf.behance.net/project_modules/2800_opt_1/9d2e8896750899.5eb54f3381452.png"
    },
    {
      _id: "4",
      title: "C++ Programming for Beginners",
      description: "C++ is in demand for software development, finance, gaming, and embedded systems.This course equips you with the skills required to build robust applications and solve complex programming problems. You’ll learn object-oriented programming, data structures, and STL while practicing coding challenges, preparing you for technical interviews and real-world development roles.",
      videoUrl:"https://www.youtube.com/embed/ZzaPdXTrSb8?si=ZM4v_yhzvJ4Nb-g6",
      img: "https://tse3.mm.bing.net/th/id/OIP.2aechBWVj67hzCgnRqHGXgHaDe?pid=Api&P=0&h=180",
    },
    {
  _id: "5",
  title: "JavaScript Essentials for Web Development",
  description: "JavaScript is the backbone of modern web development. This course introduces variables, functions, DOM manipulation, ES6 features, and asynchronous programming. You will create interactive web applications and strengthen your frontend development skills.",
  videoUrl: "https://www.youtube.com/embed/PkZNo7MFNFg",
  img: "https://www.classcentral.com/report/wp-content/uploads/2017/10/js-and-frameworks-banner.png"
},
    {
  _id: "9",
  title: "React.js for Frontend Development",
  description: "React is a powerful JavaScript library for building modern user interfaces. This course covers components, hooks, routing, and state management fundamentals. You will build reusable UI components and real-world projects used in production applications.",
  videoUrl: "https://www.youtube.com/embed/bMknfKXIFA8",
  img: "https://i.ytimg.com/vi/fSp2C7QPH8M/maxresdefault.jpg"
}

  ]);
  }, [credentials]);

  const credentialsCallback = (newCredentials) => {
    setCredentials(newCredentials);
    console.log("Updated Credentials:", newCredentials);
  };

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login credentials={credentials} />} />
        <Route path="/register" element={<Register credentials={credentials} credentialsCallback={credentialsCallback} />} />
        <Route path="/courses" element={<Courses courses={courses} />} />
        <Route path="/courses/:id" element={<CourseDetails courses={courses}/>} />
      </Routes>
    </BrowserRouter>
  );
}
