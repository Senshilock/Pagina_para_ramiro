let notes =
JSON.parse(localStorage.getItem("ramiroNotes"))
|| [];

const saveBtn =
document.getElementById("saveNote");

const noteInput =
document.getElementById("noteInput");

const notesList =
document.getElementById("notesList");

function renderNotes(){

    notesList.innerHTML = "";

    notes.forEach((note,index)=>{

        const card =
        document.createElement("div");

        card.className = "note-card";

        card.innerHTML = `
            <button
            class="delete-note"
            data-id="${index}">
            ✖
            </button>

            ${note.text}

            <br><br>

            <small>
            ${note.date}
            </small>
        `;

        notesList.appendChild(card);

    });

    document
    .querySelectorAll(".delete-note")
    .forEach(button=>{

        button.addEventListener("click",()=>{

            notes.splice(
                button.dataset.id,
                1
            );

            localStorage.setItem(
                "ramiroNotes",
                JSON.stringify(notes)
            );

            renderNotes();

        });

    });

}

saveBtn.addEventListener("click",()=>{

    const text =
    noteInput.value.trim();

    if(text==="") return;

    notes.unshift({

        text:text,

        date:new Date()
        .toLocaleString()

    });

    localStorage.setItem(
        "ramiroNotes",
        JSON.stringify(notes)
    );

    noteInput.value="";

    renderNotes();

});

renderNotes();