using KickBoxingClub.API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace KickBoxingClub.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SessionsController : ControllerBase
    {
        private readonly KickBoxingClubDbContext _context;

        public SessionsController(KickBoxingClubDbContext context)
        {
            _context = context;
        }

        // GET: api/Sessions
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Session>>> GetSessions()
        {
            // We include the related data (SessionType and Trainer/Account)
            return await _context.Sessions
                .Include(s => s.SessionType)
                .Include(s => s.Trainer)
                    .ThenInclude(t => t.User) // Assuming Account links to User
                .ToListAsync();
        }
    }
}