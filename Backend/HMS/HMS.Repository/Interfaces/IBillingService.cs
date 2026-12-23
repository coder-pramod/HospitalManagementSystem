using HMS.Data.Models;
using System;
using System.Collections.Generic;
using System.Text;

namespace HMS.Repository.Interfaces
{
    public interface IBillingService
    {
        Task<IEnumerable<Billing>> GetAllBillingsAsync();
        Task<Billing?> GetBillingByIdAsync(int id);
        Task<Billing> AddBillingAsync(Billing billing);
        Task<Billing?> UpdateBillingAsync(int id, Billing billing);
        Task<bool> DeleteBillingAsync(int id);
    }
}
