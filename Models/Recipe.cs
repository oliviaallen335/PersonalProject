namespace RecipeApi.Models
{
    public class Recipe
    {
        public int Id { get; set; }
        public string? Name { get; set; }
        public int CookTime { get; set; }
        public string? Description { get; set; }
    }
}