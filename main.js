let container = document.querySelector("#cardsContainer");
let form = document.querySelector("#post");

function creatCard(post) {   // инпуттагы маалымат тушчу функция
    let card = document.createElement("div");
    card.className = 'card';
    card.innerHTML = `
    <h3>${post.title}</h3>
    <p>${post.body}</p>
    <button class="deleteBtn"> Delete </button>
    `
    function deleteData() {   // беккендеги маалымат очуруу функция
        fetch(`https://jsonplaceholder.typicode.com/posts/${ post.id }`, {
            method: 'DELETE',
        })
        .then( () => {
           card.remove() 
        })
        .catch( (error) => console.log( error ) )
    }
    card.querySelector(".deleteBtn").addEventListener("click", deleteData);
    container.append(card);
}

// GET ЗАПРОС

fetch('https://jsonplaceholder.typicode.com/posts?_limit=2')
    .then( res => res.json() )   // text()
    .then( (posts) => posts.forEach( creatCard) )
    .catch( (error) => console.log( error ) )

// POST ЗАПРОС

form.addEventListener("submit", (e) => {
    e.preventDefault(  );
    let title = form.querySelector("#title").value;
    let body = form.querySelector("#body").value;

    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {'Content-type': 'application/json'},
           body: JSON.stringify( { title, body, userId: 1, } ),
    })
    .then( (res) => res.json() )
    .then( (post) => {
        creatCard( post ) 
        form.reset()
    } )

    .catch( (error) => console.log( error ) )
} )