const myBox = document.querySelector(".box");

async function uyvazifa1() {
  const request = await fetch(`https://jsonplaceholder.typicode.com/posts`)
  const data = await request.json();
  for (const element of data) {
    const html = `
  <article>
  <h3>ID: ${element.id}</h3>
  <h4>${element.title}</h4>
  <p>${element.body}</p>
  <br>
  </article>
  `;
    myBox.insertAdjacentHTML("beforeend", html);
  }
}
uyvazifa1();
