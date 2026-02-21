using System.Collections.Generic;
using EventRegistrationAPI.Models;

namespace EventRegistrationAPI.Data
{
    public static class EventStore
    {
        public static List<Event> Events { get; set; } = new List<Event>();
    }
}
