namespace PlanneFy.Backend.Models
{
    public class TaskItem
    {
        public int Id { get; set; }
        public string Text { get; set; } = string.Empty;
        public bool IsComplited { get; set; }
    }
}
