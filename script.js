const output = document.getElementById("output");
const btn = document.getElementById("fetchBtn");

// Utility function: Create a table and display data
function displayTable(data, title) {
  const section = document.createElement("div");
  const heading = document.createElement("h2");
  heading.textContent = title;

  const table = document.createElement("table");
  const keys = Object.keys(data[0]);

  // Table header
  const thead = document.createElement("thead");
  const headerRow = document.createElement("tr");
  keys.forEach(key => {
    const th = document.createElement("th");
    th.textContent = key;
    headerRow.appendChild(th);
  });
  thead.appendChild(headerRow);
  table.appendChild(thead);

  // Table body
  const tbody = document.createElement("tbody");
  data.forEach(item => {
    const row = document.createElement("tr");
    keys.forEach(key => {
      const td = document.createElement("td");
      td.textContent = item[key];
      row.appendChild(td);
    });
    tbody.appendChild(row);
  });
  table.appendChild(tbody);

  section.appendChild(heading);
  section.appendChild(table);
  output.appendChild(section);
}

// Promise function for API 1 (Posts)
function promiseAPI1() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      fetch("https://dummyjson.com/posts")
        .then(res => res.json())
        .then(data => {
          displayTable(data.posts.slice(0, 5), "Posts Data"); // Display first 5
          resolve(true);
        })
        .catch(err => reject("Error fetching posts: " + err));
    }, 1000);
  });
}

// Promise function for API 2 (Products)
function promiseAPI2() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      fetch("https://dummyjson.com/products")
        .then(res => res.json())
        .then(data => {
          displayTable(data.products.slice(0, 5), "Products Data"); // Display first 5
          resolve(true);
        })
        .catch(err => reject("Error fetching products: " + err));
    }, 2000);
  });
}

// Promise function for API 3 (Todos)
function promiseAPI3() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      fetch("https://dummyjson.com/todos")
        .then(res => res.json())
        .then(data => {
          displayTable(data.todos.slice(0, 5), "Todos Data"); // Display first 5
          resolve(true);
        })
        .catch(err => reject("Error fetching todos: " + err));
    }, 3000);
  });
}

// Main button click → Start promise chaining
btn.addEventListener("click", () => {
  output.innerHTML = ""; // Clear previous data
  promiseAPI1()
    .then(result => {
      if (result) return promiseAPI2();
    })
    .then(result => {
      if (result) return promiseAPI3();
    })
    .catch(err => {
      output.innerHTML = `<p style="color:red;">${err}</p>`;
    });
});
