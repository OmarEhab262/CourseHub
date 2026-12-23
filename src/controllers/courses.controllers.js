import { courses } from "../data/courses.js";

//Get All Courses
export const getAllCourses = (req, res) => {
  return res.status(200).json(courses);
};

//Get Single Course
export const getSingleCourse = (req, res) => {
  const courseId = Number(req.params.id);

  const course = courses.find((course) => course.id === courseId);

  if (!course) {
    return res.status(404).json({
      message: `Course by id ${courseId} not found`,
    });
  }

  return res.status(200).json(course);
};

//Post Course
export const postNewCourse = (req, res) => {
  const newCourse = {
    id: Math.max(0, ...courses.map((course) => course.id)) + 1,
    title: req.body.title,
    price: req.body.price,
  };

  courses.push(newCourse);

  return res.status(201).json(newCourse);
};

//Update Course
export const updateCourse = (req, res) => {
  const courseId = Number(req.params.id);

  const courseIndex = courses.findIndex((course) => course.id === courseId);

  if (courseIndex === -1) {
    return res.status(404).json({
      message: `Course not found`,
    });
  }

  const { title, price } = req.body;

  courses[courseIndex] = {
    ...courses[courseIndex],
    ...(title !== undefined && { title }),
    ...(price !== undefined && { price }),
  };

  return res.status(200).json(courses[courseIndex]);
};

//Delete Course
export const deleteCourse = (req, res) => {
  const courseId = Number(req.params.id);

  const courseIndex = courses.findIndex((course) => course.id === courseId);

  if (courseIndex === -1) {
    return res.status(404).json({
      message: "Course not found",
    });
  }

  courses.splice(courseIndex, 1);

  return res.status(200).json({
    message: "Course deleted successfully",
    courses,
  });
};
