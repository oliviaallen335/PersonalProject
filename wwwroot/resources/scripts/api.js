const baseUrl = "/api/planner"; 
const recipeEndpoint = baseUrl + "/recipes";
const planEndpoint = baseUrl + "/mealplan";


let recipeList = [];
let currentRecipe = {};
let mealPlanList = [];



//fills the recipe list box and the planners dropdown
function populateRecipeList() {
  fetch(recipeEndpoint)
    .then(function (response) {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    .then(function (json) {
      recipeList = json;

      let listHtml = '<select class="listBox" onchange="handleRecipeChange()" id="selectRecipeListBox" size="15">';
      listHtml += '<option value="">Select a recipe...</option>';
      for (let i = 0; i < json.length; i++) {
        listHtml += `<option value="${json[i].id}">${json[i].name}</option>`;
      }
      listHtml += "</select>";
      document.getElementById("recipeListBox").innerHTML = listHtml;

      let selectHtml = '<option value="">Select a recipe...</option>';
      for (let i = 0; i < json.length; i++) {
        selectHtml += `<option value="${json[i].id}">${json[i].name}</option>`;
      }
      document.getElementById("planRecipeSelect").innerHTML = selectHtml;
    })
    .catch(function (error) {
      console.log("Error...", error);
      document.getElementById("recipeListBox").innerHTML = `<div class="alert alert-danger"><strong>Error:</strong> Could not load.....</div>`;
    });
}


//creates a new recipe
function postRecipe() {
  const sendRecipe = {
    name: document.getElementById("recipeName").value,
    cookTime: parseInt(document.getElementById("recipeCookTime").value) || 0,
    description: document.getElementById("recipeDescription").value
  };

  fetch(recipeEndpoint, {
    method: "POST",
    headers: { "Accept": 'application/json', "Content-Type": 'application/json' },
    body: JSON.stringify(sendRecipe)
  })
    .then((response) => {
      console.log("POST Recipe successful", response);
      populateRecipeList();
      blankRecipeFields();
      makeRecipeFormReadOnly();
      showRecipeButtons();
    });
}


//updates an existing recipe via PUT
function putRecipe(id) {
  //gets data from form
  const sendRecipe = {
    id: id,
    name: document.getElementById("recipeName").value,
    cookTime: parseInt(document.getElementById("recipeCookTime").value) || 0,
    description: document.getElementById("recipeDescription").value
  };

  fetch(recipeEndpoint + "/" + id, {
    method: "PUT",
    headers: { "Accept": 'application/json', "Content-Type": 'application/json' },
    body: JSON.stringify(sendRecipe)
  })
    .then((response) => {
      console.log("PUT Recipe successful", response);
      currentRecipe = sendRecipe;
      populateRecipeList();
      makeRecipeFormReadOnly();
      showRecipeButtons();
    });
}


//deletes a recipe 
function deleteRecipe(id) {
  fetch(recipeEndpoint + "/" + id, {
    method: "DELETE",
    headers: { "Accept": 'application/json', "Content-Type": 'application/json' }
  })
    .then((response) => {
      console.log("DELETE Recipe successful", response);
      blankRecipeFields();
      populateRecipeList();
    });
}


//gets all meal plan entries from the api
function populatePlannerList() {
  fetch(planEndpoint)
    .then(function (response) {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    .then(function (json) {
      mealPlanList = json;
      displaySortedPlanner(); 
    })
    .catch(function (error) {
      console.log("Error...", error);
      document.getElementById("plannerReportBox").innerHTML = `<div class="alert alert-danger"><strong>Error:</strong> Could not load.</div>`;
    });
}

//creates a new meal plan entry via POST
function postMealPlanEntry() { 
  const dateValue = document.getElementById("planDate").value;
  //converting YYYY-MM-DD to MM/DD/YY here
  const [year, month, day] = dateValue.split('-');
  const formattedDate = `${month}/${day}/${year.slice(-2)}`;

  //gets data from form
  const newEntry = {
    recipeId: parseInt(document.getElementById("planRecipeSelect").value),
    dateToEat: formattedDate,
    mealType: document.getElementById("planMealType").value
  };

  
  fetch(planEndpoint, {
    method: "POST",
    headers: { "Accept": 'application/json', "Content-Type": 'application/json' },
    body: JSON.stringify(newEntry)
  })
    .then((response) => {
      console.log("POST MealPlanEntry successful", response);
      //resets the form 
      document.getElementById("planRecipeSelect").value = "";
      document.getElementById("planDate").value = "";
      document.getElementById("planMealType").value = "Breakfast";
      populatePlannerList();
    });
}