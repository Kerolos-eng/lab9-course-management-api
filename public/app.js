const coursesEl = document.querySelector('#courses');
const statusEl = document.querySelector('#status');
const form = document.querySelector('#course-form');

async function loadCourses() {
  const response = await fetch('/api/courses');
  const result = await response.json();
  statusEl.textContent = `${result.count} course(s) loaded from the API`;
  coursesEl.innerHTML = result.data.map(course => `<article class="course"><h3>${course.title}</h3><p>${course.description}</p><div class="meta"><span>${course.instructor} · ${course.category}</span><span class="price">$${Number(course.price).toFixed(2)}</span></div><div class="meta"><span>${course.enrolledStudents} enrolled</span><button onclick="removeCourse('${course.id}')">Delete</button></div></article>`).join('') || '<div class="card">No courses yet.</div>';
}
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  data.price = Number(data.price);
  const response = await fetch('/api/courses', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data) });
  if (response.ok) { form.reset(); await loadCourses(); }
});
async function removeCourse(id) { await fetch(`/api/courses/${id}`, { method: 'DELETE' }); await loadCourses(); }
document.querySelector('#refresh').addEventListener('click', loadCourses);
loadCourses();
