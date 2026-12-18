import { useEffect, useState } from "react";
import "./App.css";

// Replace these URLs with your own API endpoints
const API = {
  recipes: "https://mission-5-submission-backend-starter-production.up.railway.app/recipes",
  recipeById: "https://mission-5-submission-backend-starter-production.up.railway.app/recipes/1",
  createRecipe: "https://mission-5-submission-backend-starter-production.up.railway.app/recipes",

  users: "https://mission-5-submission-backend-starter-production.up.railway.app/users",
  createUser: "https://mission-5-submission-backend-starter-production.up.railway.app/users",

  categories: "https://mission-5-submission-backend-starter-production.up.railway.app/categories",
};

function Recipes() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    fetch(API.recipes)
      .then((response) => response.json())
      .then((data) => setRecipes(data));
  }, []);

  return (
    <section>
      <h2>Recipes</h2>

      {recipes.map((recipe) => (
        <article key={recipe.id}>
          <div className="recipe-category-row">
            <h3><span className="recipe-category">{recipe.category}</span></h3>
          </div>
          <h3>{recipe.name}</h3>
          <h4><strong>Ingredients: </strong></h4>
          <p>{recipe.ingredients}</p>
          <h4><strong>Instructions: </strong></h4>
          <p>{recipe.instructions}</p>
          <small>
            Author: {recipe.author}
          </small>
        </article>
      ))}
    </section>
  );
}

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch(API.users)
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <section className="users">
      <h2>Users</h2>

      {users.map((user) => (
        <p key={user.id}>
          {user.name} - {user.email}
        </p>
      ))}
    </section>
  );
}

function Categories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch(API.categories)
      .then((response) => response.json())
      .then((data) => setCategories(data));
  }, []);

  return (
    <section className="categories">
      <h2>Categories</h2>

      {categories.map((category) => (
        <p key={category.id}>{category.name}</p>
      ))}
    </section>
  );
}

function AddUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const response = await fetch(API.createUser, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
      }),
    });
    const data = await response.json();

    if (!response.ok) {
      alert(data.error || "Could not add user");
      return;
    }

    setName("");
    setEmail("");

    alert("User added!");
  }

  return (
    <section className="add-users">
      <h2>Add User</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <button type="submit">Add User</button>
      </form>
    </section>
  );
}

function AddRecipe() {
  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [authorId, setAuthorId] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [instructions, setInstructions] = useState("");

  useEffect(() => {
    fetch(API.users)
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []);

  useEffect(() => {
    fetch(API.categories)
      .then((response) => response.json())
      .then((data) => setCategories(data));
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();

    const response = await fetch(API.createRecipe, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        ingredients,
        author_id: Number(authorId),
        category_id: Number(categoryId),
        instructions,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.error || "Could not add recipe");
      return;
    }

    setName("");
    setIngredients("");
    setAuthorId("")
    setCategoryId("");
    setInstructions("");

    alert("Recipe added!");
  }

  return (
    <section className="add-recipe">
      <h2>Add Recipe</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Recipe name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />


        <textarea
          placeholder="Ingredients"
          value={ingredients}
          onChange={(event) => setIngredients(event.target.value)}
        />


        <select
          value={authorId}
          onChange={(event) => setAuthorId(event.target.value)}
          required>
          <option value="">Choose an author</option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>{user.name}</option>
          ))}
        </select>


        <select
          value={categoryId}
          onChange={(event) => setCategoryId(event.target.value)}
          required>
          <option value="">Choose a category</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>{category.name}</option>
          ))}
        </select>


        <textarea
          placeholder="Instructions"
          value={instructions}
          onChange={(event) => setInstructions(event.target.value)}
        />

        <button type="submit">Add Recipe</button>
      </form>
    </section>
  );
}

/*const [ currentUser, setCurrentUser ] = useState(null);
const [ loginName, setLoginName ] = useState("");
const [ loginPassword, setLoginPassword ] = useState("");
const [ loginStatus, setLoginStatus ] = useState("Not logged in");
function login() {
  fetch(`${API_BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: loginName, password: loginPassword }),
  })
    .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
    .then(({ ok, data }) => {
      if (ok) {
        setCurrentUser(data)
        setLoginStatus(`Logged in as ${data.name}`)
      } else {
        setCurrentUser(null)
        setLoginStatus(data.error)
      }
    })
    .catch((err) => console.error(err))
}*/

function App() {
  return (
    <main>
      <header className="header">
        <h1><img src="/MeowCanCook.png" alt="" />MeowCanCook</h1>
        <p>A simple recipe collection...even a cat can cook.</p>
      </header>

      <div className="layout">
        <aside className="left-panel">
          <AddUser />
          <AddRecipe />
        </aside>

        <div className="middle-panel">
          <Recipes />
        </div>

        <aside className="right-panel">
          <Users />
          <Categories />
        </aside>
      </div>
    </main>
  );
}

export default App;
