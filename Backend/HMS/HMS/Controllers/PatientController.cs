using HMS.Data.Models;
using HMS.PatientDTO;
using HMS.Repository.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace HMS.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class PatientController : ControllerBase
    {
        private readonly IPatientRepository _patientRepository;

        public PatientController(IPatientRepository patientRepository)
        {
            _patientRepository = patientRepository;
        }

        // GET: api/patient
        [HttpGet]
        public async Task<IActionResult> GetAllPatients()
        {
            var patients = await _patientRepository
                .GetAllPatientsAsync();

            return Ok(patients);
        }

        // GET: api/patient/1
        [HttpGet("{id}")]
        public async Task<IActionResult> GetPatientById(int id)
        {
            var patient = await _patientRepository
                .GetPatientByIdAsync(id);

            if (patient == null)
            {
                return NotFound("Patient not found");
            }

            return Ok(patient);
        }

        // POST: api/patient
        [HttpPost]
        public async Task<IActionResult> AddPatient(
            [FromBody] PatientCreateDto dto)
        {
            var patient = new Patient
            {
                PatientName = dto.PatientName,
                Age = dto.Age,
                Gender = dto.Gender,
                MobileNumber = dto.MobileNumber,
                Address = dto.Address,
                Disease = dto.Disease,
                AdmissionDate = DateTime.UtcNow
            };

            var result = await _patientRepository
                .AddPatientAsync(patient);

            return CreatedAtAction(
                nameof(GetPatientById),
                new { id = result.PatientId },
                result);
        }

        // PUT: api/patient/1
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdatePatient(
            int id,
            [FromBody] PatientUpdateDto dto)
        {
            var patient = new Patient
            {
                PatientId = id,
                PatientName = dto.PatientName,
                Age = dto.Age,
                Gender = dto.Gender,
                MobileNumber = dto.MobileNumber,
                Address = dto.Address,
                Disease = dto.Disease
            };

            var updated = await _patientRepository
                .UpdatePatientAsync(patient);

            if (!updated)
            {
                return NotFound("Patient not found");
            }

            return NoContent();
        }

        // DELETE: api/patient/1
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePatient(int id)
        {
            var deleted = await _patientRepository
                .DeletePatientAsync(id);

            if (!deleted)
            {
                return NotFound("Patient not found");
            }

            return NoContent();
        }
    }
}
