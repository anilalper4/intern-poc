using System.ComponentModel.DataAnnotations;

namespace InternPoc.Api.Dtos;

public class ProductCreateDto
{
    [Required]
    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    [Range(0.01, 1000000)]
    public decimal Price { get; set; }
}
