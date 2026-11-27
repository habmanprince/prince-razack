const addButton = document.querySelector("button");
const input = document.querySelector("input");
const taskList = document.querySelector("ul");

function addDeleteFeature(li) {
    li.addEventListener("click", () => {
        const answer = confirm(
            "Do you want to delete this task?\n\n" + li.textContent
        );

        if (answer) {
            li.remove();
        }
    });
}

document.querySelectorAll("li").forEach(addDeleteFeature);

addButton.addEventListener("click", () => {
    if (input.value.trim() === "") return;

    const li = document.createElement("li");
    li.textContent = input.value;

    addDeleteFeature(li);

    taskList.appendChild(li);

    input.value = "";
})