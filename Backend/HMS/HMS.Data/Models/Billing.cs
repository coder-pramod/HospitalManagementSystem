using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text;

namespace HMS.Data.Models
{
    public class Billing
    {
        [Key]
        public int BillingId { get; set; }

        [Required]
        public int PatientId { get; set; }

        public int? AppointmentId { get; set; }

        [Required]
        [Precision(18, 2)]
        public decimal Amount { get; set; }

        [Required]
        public string PaymentMethod { get; set; } = string.Empty;

        [Required]
        public string PaymentStatus { get; set; } = "Pending";

        public DateTime BillingDate { get; set; } = DateTime.Now;

        public Patient? Patient { get; set; }

        public Appointment? Appointment { get; set; }
    }
}
