function handleOnLoad() {
  populateRecipeList();
  populatePlannerList();
}


function handleRecipeChange() {
  const selectedId = document.getElementById("selectRecipeListBox").value;

  for (let i = 0; i < recipeList.length; i++) {
    if (recipeList[i].id == selectedId) {
      currentRecipe = recipeList[i];
      break; 
    }
  }
  populateRecipeForm();
}


function populateRecipeForm() {
  document.getElementById("recipeId").value = currentRecipe.id || "";
  document.getElementById("recipeName").value = currentRecipe.name || "";
  document.getElementById("recipeCookTime").value = currentRecipe.cookTime || "";
  document.getElementById("recipeDescription").value = currentRecipe.description || "";
}

//new click!
function handleRecipeNewClick() {
  blankRecipeFields();
  makeRecipeFormEditable();
  hideRecipeButtons();
  const buttonHtml = `<button class="btn btn-success" onclick="handleRecipeSaveNew()">Save New</button>
                      <button class="btn btn-warning" onclick="handleRecipeCancel()">Cancel</button>`;
  document.getElementById("recipeSaveButtonSpan").innerHTML = buttonHtml;
  document.getElementById("recipeSaveButtonSpan").style.display = "inline-block";
}

//edit click!
function handleRecipeEditClick() {
  makeRecipeFormEditable();
  hideRecipeButtons();
  const buttonHtml = `<button class="btn btn-success" onclick="handleRecipeSaveEdit(${currentRecipe.id})">Save Edit</button>
                      <button class="btn btn-warning" onclick="handleRecipeCancel()">Cancel</button>`;
  document.getElementById("recipeSaveButtonSpan").innerHTML = buttonHtml;
  document.getElementById("recipeSaveButtonSpan").style.display = "inline-block";
}

//delete click!
function handleRecipeDeleteClick() {
      deleteRecipe(currentRecipe.id); 
}

//new save click!
function handleRecipeSaveNew() {
  postRecipe();
}


//the save button click!
function handleRecipeSaveEdit(id) {
  putRecipe(id);
}

//when users click the cancel button
function handleRecipeCancel() {
  populateRecipeForm(); 
  makeRecipeFormReadOnly();
  showRecipeButtons();
}


function blankRecipeFields() {
  currentRecipe = {};
  document.getElementById("recipeId").value = "";
  document.getElementById("recipeName").value = "";
  document.getElementById("recipeCookTime").value = "";
  document.getElementById("recipeDescription").value = "";
}


function makeRecipeFormEditable() {
  document.getElementById("recipeName").readOnly = false;
  document.getElementById("recipeCookTime").readOnly = false;
  document.getElementById("recipeDescription").readOnly = false;
}


function makeRecipeFormReadOnly() {
  document.getElementById("recipeName").readOnly = true;
  document.getElementById("recipeCookTime").readOnly = true;
  document.getElementById("recipeDescription").readOnly = true;
}


function hideRecipeButtons() {
  document.getElementById("recipeNewButton").style.display = "none";
  document.getElementById("recipeEditButton").style.display = "none";
  document.getElementById("recipeDeleteButton").style.display = "none";
}


function showRecipeButtons() {
  document.getElementById("recipeNewButton").style.display = "inline-block";
  document.getElementById("recipeEditButton").style.display = "inline-block";
  document.getElementById("recipeDeleteButton").style.display = "inline-block";
  document.getElementById("recipeSaveButtonSpan").style.display = "none";
}


//when user clicks the add meal plan button
function handleAddPlanEntry() {
  postMealPlanEntry(); 
}


function findRecipeNameById(id) {
  for (let i = 0; i < recipeList.length; i++) {
    if (recipeList[i].id === id) {
      return recipeList[i].name;
    }
  }
  return "Unknown Recipe";
}

//sorts a displays the meal plans
function displaySortedPlanner() {
  if (mealPlanList.length === 0) {
    document.getElementById("plannerReportBox").innerHTML = "<p>Its empty over here.... :[ Add some entries!</p>";
    return;
  }
  //must sort the data
  const sortedPlan = sortMealPlan(mealPlanList);

  let reportHtml = "";
  for (let i = 0; i < sortedPlan.length; i++) {
    let entry = sortedPlan[i];
    const recipeName = findRecipeNameById(entry.recipeId);

    reportHtml += `
      <div class="plan-entry">
        <h5>${entry.dateToEat} - ${entry.mealType}</h5>
        <p>${recipeName}</p>
      </div>
    `;
  }
  //displays the report
  document.getElementById("plannerReportBox").innerHTML = reportHtml;
}


function sortMealPlan(array) {
  let sortedArray = [...array]; //makes a copy

  for (let i = 0; i < sortedArray.length - 1; i++) {
    let min = i;
    for (let j = i + 1; j < sortedArray.length; j++) {
      let dateMin = new Date(sortedArray[min].dateToEat);
      let dateJ = new Date(sortedArray[j].dateToEat);

      if (dateJ < dateMin) {
        min = j;
      }
    }

    if (min !== i) {
      swap(sortedArray, min, i); 
    }
  }
  return sortedArray;
}


function swap(array, x, y) {
  let temp = array[x];
  array[x] = array[y];
  array[y] = temp;
}