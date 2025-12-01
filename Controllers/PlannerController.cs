using Microsoft.AspNetCore.Mvc;
using RecipeApi.Models; 
using System.IO;       
using System.Collections.Generic;


namespace RecipeApi.Controllers
{
    [ApiController]
    [Route("api/planner")]
    public class PlannerController : ControllerBase
    {
        private const string RecipeFile = "recipes.txt";
        private const string PlanFile = "mealplan.txt";
        private const char Delimiter = '#';

        
        private int GetNextId(string filePath)
        {
            if (!System.IO.File.Exists(filePath))
            {
                return 1;
            }

            string lastLine = "";
            int count = 0;
            
            
            using (StreamReader reader = new StreamReader(filePath))
            {
                string line = reader.ReadLine();
                while (line != null)
                {
                    if (!string.IsNullOrEmpty(line)) 
                    {
                        lastLine = line; 
                        count++;
                    }
                    line = reader.ReadLine();
                }
            }

            if (count == 0)
            {
                return 1;
            }

            
            return int.Parse(lastLine.Split(Delimiter)[0]) + 1;
        }

        //reads all the recipes in
        [HttpGet("recipes")]
        public ActionResult<List<Recipe>> GetRecipes()
        {
            var recipes = new List<Recipe>(); 
            if (!System.IO.File.Exists(RecipeFile))
            {
                return recipes;
            }

            using (StreamReader reader = new StreamReader(RecipeFile))
            {
                string line = reader.ReadLine();
                while (line != null)
                {
                    var parts = line.Split(Delimiter); 
                    if (parts.Length == 4)
                    {
                        recipes.Add(new Recipe
                        {
                            Id = int.Parse(parts[0]),
                            Name = parts[1],
                            CookTime = int.Parse(parts[2]),
                            Description = parts[3]
                        });
                    }
                    line = reader.ReadLine();
                }
            }
            return recipes;
        }

        //adds a new recipe to the end of the file
        [HttpPost("recipes")]
        public ActionResult<Recipe> CreateRecipe(Recipe newRecipe)
        {
            newRecipe.Id = GetNextId(RecipeFile);

            string line = $"{newRecipe.Id}{Delimiter}{newRecipe.Name}{Delimiter}{newRecipe.CookTime}{Delimiter}{newRecipe.Description}";
            
            using (StreamWriter writer = new StreamWriter(RecipeFile, append: true)) 
            {
                writer.WriteLine(line);
            }
            return CreatedAtAction(nameof(GetRecipes), newRecipe);
        }

        //lets the user update a specific parts of a recipe
        [HttpPut("recipes/{id}")]
        public IActionResult UpdateRecipe(int id, Recipe updatedRecipe)
        {
            if (id != updatedRecipe.Id) return BadRequest();

            
            var lines = System.IO.File.ReadAllLines(RecipeFile).ToList();
            int index = -1;

            for (int i = 0; i < lines.Count; i++)
            {
                //check the ID at the start
                if (int.Parse(lines[i].Split(Delimiter)[0]) == id)
                {
                    index = i;
                    break; //found yippieee
                }
            }

            if (index == -1) return NotFound(); 

            //update the line in the list
            string line = $"{updatedRecipe.Id}{Delimiter}{updatedRecipe.Name}{Delimiter}{updatedRecipe.CookTime}{Delimiter}{updatedRecipe.Description}";
            lines[index] = line;
            
            //write the list back
            System.IO.File.WriteAllLines(RecipeFile, lines);
            return NoContent(); 
        }

        //removes a recipe from the txt file!
        [HttpDelete("recipes/{id}")]
        public IActionResult DeleteRecipe(int id)
        {
            if (!System.IO.File.Exists(RecipeFile)) return NotFound();
            
            var lines = System.IO.File.ReadAllLines(RecipeFile).ToList();
            bool found = false;
            
            //overwriting the file with everyline except the one with the chosen ID
            using (StreamWriter writer = new StreamWriter(RecipeFile, false)) 
            {
                
                for (int i = 0; i < lines.Count; i++)
                {
                    string line = lines[i];
                    int lineId = int.Parse(line.Split(Delimiter)[0]);
                    
                    if (lineId != id)
                    {
                        writer.WriteLine(line);
                    }
                    else
                    {
                        found = true;
                    }
                }
            }

            if (!found) return NotFound();
            return NoContent();
        }

        //reads all meal plans in
        [HttpGet("mealplan")]
        public ActionResult<List<MealPlanEntry>> GetMealPlan()
        {
            var plan = new List<MealPlanEntry>(); 
            if (!System.IO.File.Exists(PlanFile))
            {
                return plan;
            }
                
            using (StreamReader reader = new StreamReader(PlanFile))
            {
                string line = reader.ReadLine();
                while(line != null)
                {
                    var parts = line.Split(Delimiter); 
                    if (parts.Length == 4)
                    {
                        plan.Add(new MealPlanEntry
                        {
                            Id = int.Parse(parts[0]),
                            RecipeId = int.Parse(parts[1]),
                            DateToEat = parts[2],
                            MealType = parts[3]
                        });
                    }
                    line = reader.ReadLine();
                }
            }
            return plan;
        }

        //adds new meal plan to th end of the mealplan file
        [HttpPost("mealplan")]
        public ActionResult<MealPlanEntry> CreatePlanEntry(MealPlanEntry newEntry)
        {
            newEntry.Id = GetNextId(PlanFile);
            string line = $"{newEntry.Id}{Delimiter}{newEntry.RecipeId}{Delimiter}{newEntry.DateToEat}{Delimiter}{newEntry.MealType}";
            
            using (StreamWriter writer = new StreamWriter(PlanFile, append: true)) 
            {
                writer.WriteLine(line);
            }
            return CreatedAtAction(nameof(GetMealPlan), newEntry);
        }
    }
}