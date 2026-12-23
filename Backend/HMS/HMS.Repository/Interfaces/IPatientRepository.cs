using HMS.Data.Models;
using System;
using System.Collections.Generic;
using System.Text;

namespace HMS.Repository.Interfaces
{
    public interface IPatientRepository
    {
        Task<IEnumerable<Patient>> GetAllPatientsAsync();

        Task<Patient?> GetPatientByIdAsync(int id);

        Task<Patient> AddPatientAsync(Patient patient);

        Task<bool> UpdatePatientAsync(Patient patient);

        Task<bool> DeletePatientAsync(int id);
    }
}
