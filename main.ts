interface Student {
  id: number;
  name: string;
  class: string;
  score: number;
}

const dataDummy: Student[] = [
  {
    id: 1,
    name: "Kurniawan",
    class: "A",
    score: 90,
  },
  {
    id: 2,
    name: "Ridwan",
    class: "B",
    score: 80,
  },
  {
    id: 3,
    name: "Andi",
    class: "A",
    score: 85,
  },
  {
    id: 4,
    name: "Budi",
    class: "C",
    score: 75,
  },
  {
    id: 5,
    name: "Siti",
    class: "B",
    score: 95,
  },
  {
    id: 6,
    name: "Dewi",
    class: "A",
    score: 88,
  },
  {
    id: 7,
    name: "Rina",
    class: "C",
    score: 70,
  },
  {
    id: 8,
    name: "Fajar",
    class: "B",
    score: 82,
  },
  {
    id: 9,
    name: "Agus",
    class: "A",
    score: 91,
  },
  {
    id: 10,
    name: "Nadia",
    class: "C",
    score: 87,
  },
];

const getIdTable = document.getElementById("dataStudent") as HTMLElement;

const getIdSearch = document.getElementById(
  "searchStudent",
) as HTMLInputElement;

const getIdRata = document.getElementById("rataRata") as HTMLElement;

getIdSearch.addEventListener("input", renderStudent);

function filterStudent(keyword: string): Student[] {
  return dataDummy.filter((student) =>
    student.name.toLowerCase().includes(keyword.toLowerCase()),
  );
}

function renderStudent(): void {
  const keyword: string = getIdSearch.value;

  let no = 1;

  const listStudent: string = filterStudent(keyword)
    .map(
      (list) => `
        <tr>
          <th scope="row">${no++}</th>
          <td>${list.name}</td>
          <td>${list.class}</td>
          <td>${list.score}</td>
        </tr>
      `,
    )
    .join("");

  const nilai: number[] = filterStudent(keyword).map((list) => list.score);

  const rataRata: number = nilai.reduce(
    (total: number, num: number) => total + num,
    0,
  );

  getIdTable.innerHTML = listStudent;
  getIdRata.innerHTML = rataRata.toString();
}

renderStudent();
