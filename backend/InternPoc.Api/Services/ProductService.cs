using InternPoc.Api.Dtos;
using InternPoc.Api.Models;
using InternPoc.Api.Repositories;

namespace InternPoc.Api.Services;

public class ProductService : IProductService
{
    private readonly IProductRepository _productRepository;

    public ProductService(IProductRepository productRepository)
    {
        _productRepository = productRepository;
    }

    public async Task<List<ProductDto>> GetAllAsync()
    {
        var products = await _productRepository.GetAllAsync();
        return products.Select(MapToDto).ToList();
    }

    public async Task<ProductDto?> GetByIdAsync(int id)
    {
        var product = await _productRepository.GetByIdAsync(id);
        return product is null ? null : MapToDto(product);
    }

    public async Task<ProductDto> AddAsync(ProductCreateDto productCreateDto)
    {
        var product = new Product
        {
            Name = productCreateDto.Name.Trim(),
            Price = productCreateDto.Price,
            CreatedAt = DateTime.UtcNow
        };

        var createdProduct = await _productRepository.AddAsync(product);
        return MapToDto(createdProduct);
    }

    public async Task<ProductDto?> UpdateAsync(int id, ProductUpdateDto productUpdateDto)
    {
        var product = new Product
        {
            Id = id,
            Name = productUpdateDto.Name.Trim(),
            Price = productUpdateDto.Price
        };

        var updatedProduct = await _productRepository.UpdateAsync(product);
        return updatedProduct is null ? null : MapToDto(updatedProduct);
    }

    public Task<bool> DeleteAsync(int id)
    {
        return _productRepository.DeleteAsync(id);
    }

    private static ProductDto MapToDto(Product product)
    {
        return new ProductDto
        {
            Id = product.Id,
            Name = product.Name,
            Price = product.Price,
            CreatedAt = product.CreatedAt
        };
    }
}
