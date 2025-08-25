using LibraryManagementSystem.Data;
using LibraryManagementSystem.DTOs;
using LibraryManagementSystem.Models;
using LibraryManagementSystem.Services.Interface;
using Microsoft.EntityFrameworkCore;


namespace LibraryManagementSystem.Services
{
    public class BookService : IBookService
    {
        private readonly LibraryDBContext _context;

        public BookService(LibraryDBContext context)
        {
            _context = context;
        }

        public async Task<Book> AddBookAsync(BookDto bookDto)
        {
            var authorExists = await _context.Authors.AnyAsync(a => a.AuthorId == bookDto.AuthorId);
            if (!authorExists) return null;

            var book = new Book
            {
                Title = bookDto.Title,
                YearPublished = bookDto.YearPublished,
                AuthorId = bookDto.AuthorId
            };

            _context.Books.Add(book);
            await _context.SaveChangesAsync();
            return book;
        }
        
        public async Task<IEnumerable<Book>> GetAllBooksAsync()
        {
            return await _context.Books.Include(b => b.Author).ToListAsync();
        }


        public async Task<Book> GetBookByIdAsync(int id)
        {
            return await _context.Books.Include(b => b.Author)
                                       .FirstOrDefaultAsync(b => b.BookId == id);
        }

        public async Task<IEnumerable<Book>> GetBooksByAuthorIdAsync(int authorId)
        {
            return await _context.Books
                                 .Where(b => b.AuthorId == authorId)
                                 .Include(b => b.Author)
                                 .ToListAsync();
        }

        public async Task<bool> UpdateBookAsync(int id, BookDto bookDto)
        {
            var book = await _context.Books.FindAsync(id);
            if (book == null) return false;

            book.Title = bookDto.Title;
            book.YearPublished = bookDto.YearPublished;

            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteBookAsync(int id)
        {
            var book = await _context.Books.FindAsync(id);
            if (book == null) return false;

            _context.Books.Remove(book);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
