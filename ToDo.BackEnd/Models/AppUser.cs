using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Identity;

namespace ToDo.BackEnd.Models
{
    public class AppUser:IdentityUser
    {
        [MaxLength(200)]
        public string? DisplayName { get; set; }

        public bool Active { get; set; } = true;
    }
}