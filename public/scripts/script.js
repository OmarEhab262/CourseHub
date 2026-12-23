const API_URL = "http://localhost:3000/api/courses";

// DOM Elements
const getCoursesBtn = document.querySelector("#getCoursesBtn");
const addCourseForm = document.querySelector("#addCourseForm");
const editCourseForm = document.querySelector("#editCourseForm");
const coursesContainer = document.querySelector("#coursesContainer");
const searchInput = document.querySelector("#searchInput");

const editDialog = document.querySelector("#editDialog");
const closeDialogBtn = document.querySelector("#closeDialogBtn");
const cancelEditBtn = document.querySelector("#cancelEditBtn");

const totalCourses = document.querySelector("#totalCourses");
const totalValue = document.querySelector("#totalValue");
const averagePrice = document.querySelector("#averagePrice");
const courseCount = document.querySelector("#courseCount");

const toast = document.querySelector("#toast");

// State
let courses = [];

// API Helper
async function apiRequest(endpoint = "", options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const validationErrors = data.errors?.map((error) => error.msg).join(", ");

    throw new Error(validationErrors || data.message || "Something went wrong");
  }

  return data;
}

// Toast Notification
function showToast(message, type = "success") {
  toast.textContent = message;
  toast.className = `toast show ${type === "error" ? "error" : ""}`;

  clearTimeout(showToast.timeout);

  showToast.timeout = setTimeout(() => {
    toast.className = "toast";
  }, 3000);
}

// Format Price
function formatPrice(price) {
  return `$${Number(price).toFixed(2)}`;
}

// Get All Courses
async function getCourses() {
  coursesContainer.innerHTML = `
    <div class="empty-state">Loading courses...</div>
  `;

  try {
    courses = await apiRequest();

    renderCourses();
    updateStatistics();
  } catch (error) {
    coursesContainer.innerHTML = `
      <div class="empty-state">
        Failed to load courses. Please try again.
      </div>
    `;

    showToast(error.message, "error");
  }
}

// Render Courses
function renderCourses(filteredCourses = courses) {
  coursesContainer.innerHTML = "";

  courseCount.textContent = `${filteredCourses.length} Courses`;

  if (filteredCourses.length === 0) {
    coursesContainer.innerHTML = `
      <div class="empty-state">
        No courses found.
      </div>
    `;

    return;
  }

  filteredCourses.forEach((course) => {
    const courseCard = document.createElement("article");
    courseCard.className = "course-card";

    const courseInfo = document.createElement("div");
    courseInfo.className = "course-info";

    const avatar = document.createElement("div");
    avatar.className = "course-avatar";
    avatar.textContent = course.title.charAt(0).toUpperCase();

    const details = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = course.title;

    const id = document.createElement("p");
    id.textContent = `Course ID: #${course.id}`;

    details.append(title, id);
    courseInfo.append(avatar, details);

    const price = document.createElement("span");
    price.className = "course-price";
    price.textContent = formatPrice(course.price);

    const actions = document.createElement("div");
    actions.className = "course-actions";

    const editBtn = document.createElement("button");
    editBtn.className = "action-btn edit-btn";
    editBtn.type = "button";
    editBtn.textContent = "✎";
    editBtn.title = "Edit Course";
    editBtn.setAttribute("aria-label", "Edit course");

    editBtn.addEventListener("click", () => {
      openEditDialog(course);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "action-btn delete-btn";
    deleteBtn.type = "button";
    deleteBtn.textContent = "✕";
    deleteBtn.title = "Delete Course";
    deleteBtn.setAttribute("aria-label", "Delete course");

    deleteBtn.addEventListener("click", () => {
      deleteCourse(course.id);
    });

    actions.append(editBtn, deleteBtn);

    courseCard.append(courseInfo, price, actions);

    coursesContainer.appendChild(courseCard);
  });
}

// Update Statistics
function updateStatistics() {
  const total = courses.length;

  const sum = courses.reduce((acc, course) => acc + Number(course.price), 0);

  const average = total > 0 ? sum / total : 0;

  totalCourses.textContent = total;
  totalValue.textContent = formatPrice(sum);
  averagePrice.textContent = formatPrice(average);
}

// Add New Course
addCourseForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(addCourseForm);

  const title = formData.get("title").trim();
  const price = Number(formData.get("price"));

  try {
    const newCourse = await apiRequest("", {
      method: "POST",
      body: JSON.stringify({ title, price }),
    });

    courses.push(newCourse);

    renderCourses();
    updateStatistics();

    addCourseForm.reset();

    showToast("Course added successfully!");
  } catch (error) {
    showToast(error.message, "error");
  }
});

// Open Edit Dialog
function openEditDialog(course) {
  document.querySelector("#editId").value = course.id;
  document.querySelector("#editTitle").value = course.title;
  document.querySelector("#editPrice").value = course.price;

  editDialog.showModal();
}

// Close Edit Dialog
closeDialogBtn.addEventListener("click", () => {
  editDialog.close();
});

cancelEditBtn.addEventListener("click", () => {
  editDialog.close();
});

// Update Course
editCourseForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = document.querySelector("#editId").value;

  const title = document.querySelector("#editTitle").value.trim();
  const price = Number(document.querySelector("#editPrice").value);

  try {
    const updatedCourse = await apiRequest(`/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ title, price }),
    });

    courses = courses.map((course) =>
      course.id === Number(id) ? updatedCourse : course,
    );

    renderCourses(
      courses.filter((course) =>
        course.title.toLowerCase().includes(searchInput.value.toLowerCase()),
      ),
    );

    updateStatistics();

    editDialog.close();
    editCourseForm.reset();

    showToast("Course updated successfully!");
  } catch (error) {
    showToast(error.message, "error");
  }
});

// Delete Course
async function deleteCourse(id) {
  const confirmed = confirm("Are you sure you want to delete this course?");

  if (!confirmed) return;

  try {
    await apiRequest(`/${id}`, {
      method: "DELETE",
    });

    courses = courses.filter((course) => course.id !== id);

    renderCourses(
      courses.filter((course) =>
        course.title.toLowerCase().includes(searchInput.value.toLowerCase()),
      ),
    );

    updateStatistics();

    showToast("Course deleted successfully!");
  } catch (error) {
    showToast(error.message, "error");
  }
}

// Search Courses
searchInput.addEventListener("input", (e) => {
  const searchValue = e.target.value.toLowerCase().trim();

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(searchValue),
  );

  renderCourses(filteredCourses);
});

// Refresh Courses
getCoursesBtn.addEventListener("click", getCourses);

// Initial Load
getCourses();
