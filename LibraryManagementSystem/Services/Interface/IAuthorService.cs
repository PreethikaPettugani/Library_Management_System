using LibraryManagementSystem.DTOs;
using LibraryManagementSystem.Models;

namespace LibraryManagementSystem.Services.Interface
{
    public interface IAuthorService
    {
        Task<Author> CreateAuthorAsync(AuthorDto authorDto);
        Task<IEnumerable<Author>> GetAllAuthorsAsync();
        Task<Author> GetAuthorByIdAsync(int id);
        Task<bool> UpdateAuthorAsync(int id, AuthorDto authorDto);
        Task<bool> DeleteAuthorAsync(int id);
    }
}
