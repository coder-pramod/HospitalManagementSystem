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
    public class AppointmentController : ControllerBase
    {
        private readonly IAppointmentService _appointmentService;

        public AppointmentController(IAppointmentService appointmentService)
        {
            _appointmentService = appointmentService;
        }

        // GET: api/Appointment
        [HttpGet]
        public async Task<IActionResult> GetAllAppointments()
        {
            var appointments =
                await _appointmentService.GetAllAppointmentsAsync();

            return Ok(appointments);
        }

        // GET: api/Appointment/1
        [HttpGet("{id}")]
        public async Task<IActionResult> GetAppointmentById(int id)
        {
            var appointment =
                await _appointmentService.GetAppointmentByIdAsync(id);

            if (appointment == null)
                return NotFound("Appointment not found");

            return Ok(appointment);
        }

        // POST: api/Appointment
        [HttpPost]
        public async Task<IActionResult> AddAppointment(Appointment appointment)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var result =
                await _appointmentService.AddAppointmentAsync(appointment);

            return CreatedAtAction(
                nameof(GetAppointmentById),
                new { id = result.AppointmentId },
                result
            );
        }

        // PUT: api/Appointment/1
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateAppointment(
            int id, Appointment appointment)
        {
            var result =
                await _appointmentService.UpdateAppointmentAsync(id, appointment);

            if (result == null)
                return NotFound("Appointment not found");

            return Ok(result);
        }

        // DELETE: api/Appointment/1
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteAppointment(int id)
        {
            var result =
                await _appointmentService.DeleteAppointmentAsync(id);

            if (!result)
                return NotFound("Appointment not found");

            return Ok("Appointment deleted successfully");
        }
    }
}
