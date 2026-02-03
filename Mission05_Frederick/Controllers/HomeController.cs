using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
namespace Mission05_Frederick.Controllers
{
    public class HomeController : Controller
    {
        // This handles the Home Page (Index.cshtml)
        public IActionResult Index()
        {
            return View();
        }

        // This handles the Calculator Page (Calculator.cshtml)
        [HttpGet]
        public IActionResult Calculator()
        {
            return View();
        }
    }
}