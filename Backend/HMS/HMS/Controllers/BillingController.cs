using HMS.Data.Models;
using HMS.Repository.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace HMS.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class BillingController : ControllerBase
    {
        private readonly IBillingService _billingService;

        public BillingController(IBillingService billingService)
        {
            _billingService = billingService;
        }

        // GET: api/Billing
        [HttpGet]
        public async Task<IActionResult> GetAllBillings()
        {
            var billings = await _billingService.GetAllBillingsAsync();
            return Ok(billings);
        }

        // GET: api/Billing/1
        [HttpGet("{id}")]
        public async Task<IActionResult> GetBillingById(int id)
        {
            var billing = await _billingService.GetBillingByIdAsync(id);

            if (billing == null)
                return NotFound("Billing record not found");

            return Ok(billing);
        }

        // POST: api/Billing
        [HttpPost]
        public async Task<IActionResult> AddBilling(Billing billing)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var result = await _billingService.AddBillingAsync(billing);

            return CreatedAtAction(
                nameof(GetBillingById),
                new { id = result.BillingId },
                result
            );
        }

        // PUT: api/Billing/1
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateBilling(int id, Billing billing)
        {
            var result = await _billingService.UpdateBillingAsync(id, billing);

            if (result == null)
                return NotFound("Billing record not found");

            return Ok(result);
        }

        // DELETE: api/Billing/1
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteBilling(int id)
        {
            var result = await _billingService.DeleteBillingAsync(id);

            if (!result)
                return NotFound("Billing record not found");

            return Ok("Billing record deleted successfully");
        }
    }
}
