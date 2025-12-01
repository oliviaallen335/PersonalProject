namespace RecipeApi.Models
{
    public class MealPlanEntry
    {
        public int Id { get; set; }
        public int RecipeId { get; set; }
        public string? DateToEat { get; set; }
        public string? MealType { get; set; }
    }
}