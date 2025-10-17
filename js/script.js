// decleration
var bookMarkName = document.getElementById("bookName")
var bookMarkUrl = document.getElementById("bookURL")
var alrtMessageDiv = document.getElementById("alrtMessage")
var books = []
var regex = {
    bookName: {
        value: /^(\w){3,}$/i,
        isValid: false
    },
    bookURL: {
        value: /^https?:\/\/\w+\.(com|org)([\w\/]*)?$/i,
        isValid: false
    }
}

// check localstorage
if (localStorage.getItem("booklist") !== null) {
    books = JSON.parse(localStorage.getItem("booklist"))
    displayBooks()
}

// add button
function submitBtn() {
    var book = {
        name: bookMarkName.value,
        url: bookMarkUrl.value
    }
    if (regex.bookName.isValid && regex.bookURL.isValid && book.name !== "" && book.url !== "") {
        books.push(book)
        displayBooks()
        localStorage.setItem("booklist", JSON.stringify(books))
        clearForm()
    } else {
        alrtMessageDiv.classList.replace("d-none", "d-block")
    }
}

// display function
function displayBooks() {
    var cartona = ''
    for (var i = 0; i < books.length; i++) {
        if (books[i] == null) {
            continue
        }
        cartona += `
      <tr>
                    <td>${i + 1}</td>
                    <td>${books[i].name}</td>
                    <td><a class="text-decoration-none btn btn-visit  view" target="_blank" href="${books[i].url}">
                                <i class="fa-solid fa-eye pe-2"></i>Visit</a>
                        </td>
                    <td><button class="btn btn-delete pe-2 delete" onclick="deleteBook(${i})">
                            <i class="fa-solid fa-trash-can"></i>
                            Delete
                        </button></td>
                </tr>`
    }
    document.getElementById("tableContent").innerHTML = cartona
}

// clear function
function clearForm() {
    bookMarkName.value = ''
    bookMarkUrl.value = ''
    bookMarkName.classList.remove("is-invalid")
    bookMarkName.classList.remove("is-valid")
    bookMarkUrl.classList.remove("is-invalid")
    bookMarkUrl.classList.remove("is-valid")
}

// delete function
function deleteBook(index) {
    books.splice(index, 1)
    displayBooks()
    localStorage.setItem("booklist", JSON.stringify(books))
}

// close function
function closeAlrt() {
    alrtMessageDiv.classList.replace("d-block", "d-none")
}

// validation funcation
function validateBookInputs(element) {
    if (regex[element.id].value.test(element.value)) {
        element.classList.add("is-valid")
        element.classList.remove("is-invalid")
        regex[element.id].isValid = true
    } else {
        element.classList.add("is-invalid")
        element.classList.remove("is-valid")
        regex[element.id].isValid = false
    }
}