using System.ComponentModel.DataAnnotations;

namespace HMS.PatientDTO
{
    public class PatientUpdateDto
    {
        [Required]
        public string PatientName { get; set; } = string.Empty;

        [Range(1, 120)]
        public int Age { get; set; }

        [Required]
        public string Gender { get; set; } = string.Empty;

        [Required]
        public string MobileNumber { get; set; } = string.Empty;

        public string? Address { get; set; }

        public string? Disease { get; set; }
    
}
}
