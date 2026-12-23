using HMS.Data.Models;
using HMS.Repository.Interfaces;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Text;

namespace HMS.Repository.Implementations
{
    public class PatientRepository : IPatientRepository
    {
        private readonly HMSDBContext _context;

        public PatientRepository(HMSDBContext context)
        {
            _context = context;
        }

        // GET ALL PATIENTS
        public async Task<IEnumerable<Patient>> GetAllPatientsAsync()
        {
            return await _context.Patients
                .AsNoTracking()
                .ToListAsync();
        }

        // GET PATIENT BY ID
        public async Task<Patient?> GetPatientByIdAsync(int id)
        {
            return await _context.Patients
                .AsNoTracking()
                .FirstOrDefaultAsync(p => p.PatientId == id);
        }

        // INSERT PATIENT
        public async Task<Patient> AddPatientAsync(Patient patient)
        {
            await _context.Patients.AddAsync(patient);

            await _context.SaveChangesAsync();

            return patient;
        }

        // UPDATE PATIENT
        public async Task<bool> UpdatePatientAsync(Patient patient)
        {
            var existingPatient = await _context.Patients
                .FindAsync(patient.PatientId);

            if (existingPatient == null)
            {
                return false;
            }

            existingPatient.PatientName = patient.PatientName;
            existingPatient.Age = patient.Age;
            existingPatient.Gender = patient.Gender;
            existingPatient.MobileNumber = patient.MobileNumber;
            existingPatient.Address = patient.Address;
            existingPatient.Disease = patient.Disease;

            await _context.SaveChangesAsync();

            return true;
        }

        // DELETE PATIENT
        public async Task<bool> DeletePatientAsync(int id)
        {
            var patient = await _context.Patients.FindAsync(id);

            if (patient == null)
            {
                return false;
            }

            _context.Patients.Remove(patient);

            await _context.SaveChangesAsync();

            return true;
        }
    }
}
