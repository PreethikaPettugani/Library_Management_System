namespace LibraryManagementSystem.DTOs
{
    public class BookDto
    {
        public int BookId { get; set; }
        public string? Title { get; set; }
        public int YearPublished { get; set; }
        public int AuthorId { get; set; }
        public AuthorDto? Author { get; set; }
    }
}
