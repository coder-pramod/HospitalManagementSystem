using HMS.Data.Models;
using HMS.Repository.Interfaces;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Text;

namespace HMS.Repository.Implementations
{
    public class BillingService : IBillingService
    {
        private readonly HMSDBContext _context;

        public BillingService(HMSDBContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Billing>> GetAllBillingsAsync()
        {
            return await _context.Billings
                .Include(b => b.Patient)
                .Include(b => b.Appointment)
                .ToListAsync();
        }

        public async Task<Billing?> GetBillingByIdAsync(int id)
        {
            return await _context.Billings
                .Include(b => b.Patient)
                .Include(b => b.Appointment)
                .FirstOrDefaultAsync(b => b.BillingId == id);
        }

        public async Task<Billing> AddBillingAsync(Billing billing)
        {
            // Get existing patient
            var patient = await _context.Patients
                .FirstOrDefaultAsync(p => p.PatientId == billing.PatientId);

            if (patient == null)
                throw new Exception("Patient not found");

            // Get existing appointment
            var appointment = await _context.Appointments
                .FirstOrDefaultAsync(a => a.AppointmentId == billing.AppointmentId);

            if (appointment == null)
                throw new Exception("Appointment not found");

            // Set existing relationships
            billing.Patient = null;
            billing.Appointment = null;

            _context.Billings.Add(billing);

            await _context.SaveChangesAsync();

            return billing;
        }

        public async Task<Billing?> UpdateBillingAsync(int id, Billing billing)
        {
            var existingBilling = await _context.Billings.FindAsync(id);

            if (existingBilling == null)
                return null;

            existingBilling.PatientId = billing.PatientId;
            existingBilling.AppointmentId = billing.AppointmentId;
            existingBilling.Amount = billing.Amount;
            existingBilling.PaymentMethod = billing.PaymentMethod;
            existingBilling.PaymentStatus = billing.PaymentStatus;
            existingBilling.BillingDate = billing.BillingDate;

            await _context.SaveChangesAsync();

            return existingBilling;
        }

        public async Task<bool> DeleteBillingAsync(int id)
        {
            var billing = await _context.Billings.FindAsync(id);

            if (billing == null)
                return false;

            _context.Billings.Remove(billing);
            await _context.SaveChangesAsync();

            return true;
        }
    }
}
