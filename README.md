# MeowCanCook
MeowCanCook frontend connected to API via CRUD Endpoints.

## Features
1. Middle panel - shows all the recipes available. Frontend's Recipes component sends a request via GET/recipes route to get all the recipes. Backend queries the database and returns an array of recipe objects in JSON body. Frontend then breakdown the response and renders each recipe into its own card as per settings.
2. Add new user - when there's input for name and email, the AddUser component sends a request via POST/users. Backend attempt to create a new user. Email is set as a unique constraint to reject duplicates. If the email doesn't exist in the database, it will return 201 status when successfully insert the new user into the database and returns the new user as JSON. Else, the API will return 409 error for an email already exist. Frontend will display whether it's a success message or an error.
3. Add new recipe - once the 5 fields in the form has been fulfilled and submitted, the AddRecipe component sends a request via POST/recipes to validate the required fields and foreign-key IDs. Upon successful validation, Backend inserts the recipe objects and returns 201 created with new recipe as JSON. If missing fields or a referenced author or category doesn't exist, backend will return a 400 error. Frontend will display either a success message or an error message. 
4. Right panel shows all Users, and also the categories available. Frontend's User/Categories component sends a request via GET/users / GET/categories route to get all the users/categories. Backend queries the database and returns an array of users/categories objects in JSON body. Frontend then parse the response and renders each users/categories into its own settings.

## API features
1. Recipes support create,read,update,and delete. Users support listing and creation. Categories support listing.
2. Recipes link to users via author_id and categories through category_id.
3. Error handling for invalid references or duplicate inputs, like 409 for duplicate emails, 400 missing inputs, invalid references or bad request, 404 recipe not found, or 500 for server issues.

## API Endpoints
1. **GET /**— Displays MeowCanCook API page.
2. **GET /recipes**— Returns all recipes.
3. **GET /recipes/:id**— Returns 1 recipe.
4. **POST /recipes**— Creates a recipe using name, ingredients, author_id, category_id and instructions. 

Example request body:

```json
    {
        "name": "Example recipe",
        "ingredients": "Ingredient list",
        "author_id": 1,
        "category_id": 2,
        "instructions": "Recipe steps"                    
    }
```
5. **PUT /recipes/:id**— Updates existing recipe with name, ingredients, author_id, category_id and instructions. 

Example request body:

```json
    {
        "name": "Example recipe",
        "ingredients": "Ingredient list",
        "author_id": 3,
        "category_id": 4,
        "instructions": "Recipe steps"
    }
```
6. **DELETE /recipes/:id**— Deletes recipe.
7. **GET /users**— Returns all users.
8. **POST /users**— Creates 1 user using name and email. 

Example request body:

```json
    {
        "name": "Example name",
        "email": "abs@example.com"               
    }
```
9. **GET /categories**— Returns all categories.

## Database setup
Put .env in .gitignore. .env stores database URL with Supabase connection string. This is a sensitive information, so it should not be in readme or pushed into Github. Create users, categories and recipes tables in Supabase as database setup. Connect and paste the shared pooler URL with your password into DATABASE_URL in Backend's .env file. 

## Run locally
1. Frontend folder- npm install the neccessary modules and run dev. Frontend runs on localhost:5173. Get API URL from Railway to connect to the backend. Save and push to Github.
2. Backend folder - npm install express, pg, dotenv and cors. Create .env and .gitignore. Never put in readme or push to Github as it is private. Run npm run dev. Create a port so the API listens localhost 3000. Build route: users support GET and POST, recipe supports GET, POST, PUT and DELETE, categories support GET. Make sure to catch the errors for corresponding status i.e 500 for server issues, 404 recipe not found etc. 

## Deployment
1. Create a new project in Railway and connect Backend project from Github Repository. Set variable for DATABASE_URL as private variable on the Backend service. Deploy the project. Generate domain in settings and put the URL in Frontend's API URL so Express server must listen on it in production with 3000 as local fallback. 
2. Deploy Frontend to Vercel. Use Vite API URL as Railway Backend's public domain. Never use database URL.
