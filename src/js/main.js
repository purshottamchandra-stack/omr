// main.js

document.addEventListener("DOMContentLoaded", function() {
    loadDropdownData();
    
    document.getElementById("testCode").addEventListener("change", loadTestSettings);
    document.getElementById("omrForm").addEventListener("submit", submitOMR);
});

function loadDropdownData() {
    google.script.run.withSuccessHandler(populateDropdowns).loadDropdownData();
}

function populateDropdowns(data) {
    const branchSelect = document.getElementById("branchName");
    const courseSelect = document.getElementById("courseName");
    const testCodeSelect = document.getElementById("testCode");

    data.branches.forEach(branch => {
        const option = document.createElement("option");
        option.value = branch;
        option.textContent = branch;
        branchSelect.appendChild(option);
    });

    data.courses.forEach(course => {
        const option = document.createElement("option");
        option.value = course;
        option.textContent = course;
        courseSelect.appendChild(option);
    });

    data.testCodes.forEach(testCode => {
        const option = document.createElement("option");
        option.value = testCode;
        option.textContent = testCode;
        testCodeSelect.appendChild(option);
    });
}

function loadTestSettings() {
    const testCode = document.getElementById("testCode").value;
    google.script.run.withSuccessHandler(displayTestSettings).loadTestSettings(testCode);
}

function displayTestSettings(settings) {
    document.getElementById("totalQuestions").textContent = settings.totalQuestions;
    document.getElementById("optionsPerQuestion").textContent = settings.optionsPerQuestion;

    generateOMRQuestions(settings.totalQuestions);
}

function generateOMRQuestions(totalQuestions) {
    const questionsContainer = document.getElementById("questionsContainer");
    questionsContainer.innerHTML = "";

    for (let i = 1; i <= totalQuestions; i++) {
        const questionDiv = document.createElement("div");
        questionDiv.className = "question";

        const questionLabel = document.createElement("label");
        questionLabel.textContent = `Q${i}: `;
        questionDiv.appendChild(questionLabel);

        const options = ["A", "B", "C", "D", "E"];
        options.forEach(option => {
            const optionLabel = document.createElement("label");
            optionLabel.textContent = option;

            const optionInput = document.createElement("input");
            optionInput.type = "radio";
            optionInput.name = `question${i}`;
            optionInput.value = option;

            optionLabel.prepend(optionInput);
            questionDiv.appendChild(optionLabel);
        });

        questionsContainer.appendChild(questionDiv);
    }
}

function submitOMR(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    google.script.run.withSuccessHandler(handleSubmissionResponse).evaluateOMR(Object.fromEntries(formData));
}

function handleSubmissionResponse(response) {
    alert(`Student Name: ${response.studentName}\nTotal Marks: ${response.totalMarks}`);
    google.script.run.generatePdf(response);
}