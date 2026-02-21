using System.Linq;
using Microsoft.AspNetCore.Mvc;
using EventRegistrationAPI.Models;
using EventRegistrationAPI.Data;

namespace EventRegistrationAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EventsController : ControllerBase
    {
        // POST: api/events
        [HttpPost]
        public IActionResult CreateEvent(Event newEvent)
        {
            newEvent.Id = EventStore.Events.Count + 1;

            EventStore.Events.Add(newEvent);

            return CreatedAtAction(nameof(GetAllEvents), new { id = newEvent.Id }, newEvent);
        }

        // GET: api/events
        [HttpGet]
        public IActionResult GetAllEvents()
        {
            return Ok(EventStore.Events);
        }

        // POST: api/events/{eventId}/register
        [HttpPost("{eventId}/register")]
        public IActionResult RegisterParticipant(int eventId, Participant participant)
        {
            var existingEvent = EventStore.Events.FirstOrDefault(e => e.Id == eventId);

            if (existingEvent == null)
            {
                return NotFound("Event not found.");
            }

            if (existingEvent.Participants.Count >= existingEvent.MaxSeats)
            {
                return BadRequest("Seats are full. Registration closed.");
            }

            participant.Id = existingEvent.Participants.Count + 1;

            existingEvent.Participants.Add(participant);

            return Ok("Participant registered successfully.");
        }

    }
}
