using System;
using System.Collections.Generic;

namespace KickBoxingClub.API.Models;

public partial class DayOfWeek
{
    public int DayId { get; set; }

    public string DayName { get; set; } = null!;

    public virtual ICollection<Session> Sessions { get; set; } = new List<Session>();
}
