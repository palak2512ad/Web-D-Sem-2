[1:50 pm, 18/03/2026] Palak: <!DOCTYPE html>
<html>
<head>
    <title>Student Marks System</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<h2>Student Marks System</h2>

<input id="name" placeholder="Name">
<input id="roll" placeholder="Roll No">
<input id="math" placeholder="Math Marks">
<input id="science" placeholder="Science Marks">
<input id="english" placeholder="English Marks">

<br><br>

<button onclick="addStudent()">Add Student</button>
<button onclick="showAll()">Show All</button>
<button onclick="above80()">Above 80 Avg</button>
<button onclick="failed()">Failed</button>
<button onclick="count()">Count</button>

<div id="output"></div>

<script src="script.js"></script>
</body>
</html>
[1:50 pm, 18/03/2026] Palak: body {
    font-family: Arial;
    background: #f2f2f2;
    text-align: center;
}

input {
    margin: 5px;
    padding: 8px;
}

button {
    margin: 5px;
    padding: 8px;
    cursor: pointer;
}

#output {
    margin-top: 20px;
    background: white;
    padding: 10px;
}
[1:50 pm, 18/03/2026] Palak: let students = [];

function addStudent() {
    let s = {
        name: document.getElementById("name").value,
        roll: document.getElementById("roll").value,
        math: +document.getElementById("math").value,
        science: +document.getElementById("science").value,
        english: +document.getElementById("english").value
    };
    students.push(s);
    alert("Student Added");
}

function showAll() {
    let out = "";
    for (let s of students) {
        let total = s.math + s.science + s.english;
        let avg = total / 3;
        out += ${s.name} (${s.roll}) - Avg: ${avg.toFixed(2)}<br>;
    }
    document.getElementById("output").innerHTML = out;
}

function above80() {
    let out = "";
    for (let s of students) {
        let avg = (s.…