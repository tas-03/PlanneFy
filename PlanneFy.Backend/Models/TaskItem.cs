namespace PlanneFy.Backend.Models
{
    public class TaskItem
    {
        public Guid Id { get; set; }
        public string Text { get; set; } = string.Empty;
        public DateOnly Date { get; set; }
        public bool IsComplited { get; set; }
    }
}
