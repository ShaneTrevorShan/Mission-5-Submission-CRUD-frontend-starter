# MeowCanCook
MeowCanCook frontend connected to API via CRUD Endpoints.

## Features
1. Middle panel - shows all the recipes available. Frontend's Recipes component sends a request via GET/recipes route to get all the recipes. Backend queries the database and returns an array of recipe objects in JSON body. Frontend then breakdown the response and renders each recipe into its own card as per settings.
2. Add new user - when there's input for name and email, the AddUser component sends a request via POST/users. Backend attempt to create a new user. Email is set as a unique constraint to reject duplicates. If the email doesn't exist in the database, it will return 201 status when successfully insert the new user into the database and returns the new user as JSON. Else, the API will return 409 error for an email already exist. Frontend will display whether it's a success message or an error.
3. Add new recipe - once the 5 fields in the form has been fulfilled and submitted, the AddRecipe component sends a request via POST/recipes to validate the required fields and foreign-key IDs. Upon successful validation, Backend inserts the recipe objects and returns 201 created with new recipe as JSON. If missing fields or a referenced author or category doesn't exist, backend will return a 400 error. Frontend will display either a success message or an error message. 
4. Right panel shows Users that has contributed to the recipes, and also the categories available. Frontend's User/Categories component sends a request via GET/users / GET/categories route to get all the users/categories. Backend queries the database and returns an array of users/categories objects in JSON body. Frontend then parse the response and renders each users/categories into its own card as per settings.

## API features
1. Recipes support create/read/update/delete; users support listing/create; categories support listing.
2. Links tables via foreign-keys like author_id and category_id.
3. Error handling for invalid references or duplicate inputs, like 409 for duplicate emails, 400 invalid references or bad request, 404 recipe not found, or 500 for server issues.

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