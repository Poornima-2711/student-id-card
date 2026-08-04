const container = document.getElementById("container");
const form = document.getElementById("form");

const studentName = document.getElementById("studentName");
const studentId = document.getElementById("studentId");
const branch = document.getElementById("branch");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const studentNameInput = studentName.value.trim();
    const studentIdInput = studentId.value.trim().toUpperCase();
    const branchInput = branch.value;

    if (!/^[A-Za-z ]+$/.test(studentNameInput)) {
        alert("Student Name should contain only alphabets.");
        return;
    }

    if (!/^[0-9][A-Z]{2}[0-9]{2}[A-Z]{2}[0-9]{3}$/.test(studentIdInput)) {
        alert("Enter a valid Student ID (Example: 4MR22CS021)");
        return;
    }

    if (branchInput === "") {
        alert("Please select a branch.");
        return;
    }

    const oldCard = document.querySelector(".generatedCard");
    if (oldCard) {
        oldCard.remove();
    }

    const jsCard = document.createElement("div");
    jsCard.className = "generatedCard";

    const heading = document.createElement("h2");
    heading.textContent = "Student Information";

    const jsStuName = document.createElement("p");
    const jsStuId = document.createElement("p");
    const jsBranch = document.createElement("p");

    jsStuName.textContent = `Student Name : ${studentNameInput}`;
    jsStuId.textContent = `Student ID : ${studentIdInput}`;
    jsBranch.textContent = `Branch : ${branch.options[branch.selectedIndex].text}`;

    jsCard.appendChild(heading);
    jsCard.appendChild(jsStuName);
    jsCard.appendChild(jsStuId);
    jsCard.appendChild(jsBranch);

    container.appendChild(jsCard);

    form.reset();
});