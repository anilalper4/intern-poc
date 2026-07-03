using InternPoc.Api.Dtos;

namespace InternPoc.Api.Services;

public interface IProductService
{
    Task<List<ProductDto>> GetAllAsync();
    Task<ProductDto?> GetByIdAsync(int id);
    Task<ProductDto> AddAsync(ProductCreateDto productCreateDto);
    Task<ProductDto?> UpdateAsync(int id, ProductUpdateDto productUpdateDto);
    Task<bool> DeleteAsync(int id);
}
