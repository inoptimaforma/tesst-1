let students = [
  { id: 1, name: "Sasha", age: 17, city: "Bishkek", grades: [5, 5, 5], hobbies: ["football"], isGraduated: false },
  { id: 2, name: "Lena", age: 24, city: "Bishkek", grades: [4, 4, 4], hobbies: ["reading"], isGraduated: true },
  { id: 3, name: "Boris", age: 18, city: "Osh", grades: [5, 5, 5], hobbies: ["painting"], isGraduated: false },
  { id: 4, name: "Lisa", age: 21, city: "Bishkek", grades: [2, 5, 2], hobbies: ["travel"], isGraduated: true },
  { id: 5, name: "Peter", age: 21, city: "Osh", grades: [2, 2, 2], hobbies: ["movies"], isGraduated: true },
  { id: 6, name: "Inna", age: 24, city: "Osh", grades: [5, 4, 4], hobbies: ["cooking"], isGraduated: true },
  { id: 7, name: "Alexey", age: 20, city: "Naryn", grades: [3, 3, 2], hobbies: ["music"], isGraduated: false },
  { id: 8, name: "Katerina", age: 22, city: "Talas", grades: [4, 4, 3], hobbies: ["dance"], isGraduated: true },
  { id: 9, name: "Nickoly", age: 17, city: "Talas", grades: [5, 5, 4], hobbies: ["gaming"], isGraduated: false },
  { id: 10, name: "Sergey", age: 21, city: "Bishkek", grades: [4, 5, 3], hobbies: ["yoga"], isGraduated: false }
];


let id = document.querySelector("#studentsId");

function renderStudents() {
  id.innerHTML = "";
  students.forEach(st => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${st.name}
        <span class="status ${st.isGraduated ? "green" : "red"}"></span>
      </h3>
      <p><b>Возраст:</b> ${st.age}</p>
      <p><b>Город:</b> ${st.city}</p>
      <p class="grades"><b>Оценки:</b> ${st.grades.join(", ")}</p>
      <p class="hobbies"><b>Хобби:</b> ${st.hobbies.length ? st.hobbies.join(", ") : "нет"}</p>
    `;
    id.appendChild(card);
  });
}

renderStudents();


document.querySelector(".search-btn").addEventListener("click", () => {
  let value = document.querySelector(".search").value.trim().toLowerCase();

  let index = students.findIndex(s => s.name.toLowerCase() === value);

  if (index !== -1) {
    alert(`Индекс: ${index}`);
  } else {
    alert("Пользователь не найден");
  }
});



console.log(students.map(s => s.name));

console.log(students.filter(s => s.age <= 19));


let age = students.map(s => s.age);
let difference = Math.max(...ages) - Math.min(...ages);
console.log(diff);

console.log(students.filter(s => s.isGraduated).length);

console.log([...students].reverse());
