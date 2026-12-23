using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text;

namespace HMS.Data.Models
{
    public class Appointment
    {
        [Key]
        public int AppointmentId { get; set; }

        [Required]
        public int PatientId { get; set; }

        [Required]
        public int DoctorId { get; set; }

        [Required]
        public DateTime AppointmentDate { get; set; }

        [Required]
        public string AppointmentTime { get; set; } = string.Empty;

        public string? Reason { get; set; }

        [Required]
        public string Status { get; set; } = "Scheduled";

        // Navigation Properties
        public Patient? Patient { get; set; }

        public Doctor? Doctor { get; set; }
    }
}
