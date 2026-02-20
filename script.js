const bookList = document.getElementById('bookList');
let html = '';
let books = ['The Great Gatsby', 'Sons and Lovers', 'To Kill a Mockingbird', 'Pride and Prejudice'];


function addFront(){
    const input = document.getElementById('bookInput');
    const book = input.value.trim();
    if(book !== " "){
        books.unshift(book);
        input.value = "";
        display()
    }
}

function addEnd(){
    const input = document.getElementById('bookInput');
    const book = input.value.trim();
    if(book !== " "){
        books.push(book);
        input.value = "";
        display()
    }
}

function removeFront(){
    const input = document.getElementById('bookInput');
    const book = input.value.trim();
    if(book !== " "){
        books.shift(book);
        input.value = "";
        display()
    }
}

function removeEnd(){
    const input = document.getElementById('bookInput');
    const book = input.value.trim();
    if(book !== " "){
        books.pop(book);
        input.value = "";
        display()
    }
}

function display(){
    html = `<h4>Front of Shelf</h4>`;
    for(let i = 0; i < books.length; i++){
        html += `
        <p> ${i + 1}. ${books[i]} </p>
        `;
    }
    html += `<h4>End of Shelf</h4>`;

    bookList.innerHTML = html;
    console.log(books);
}
display()