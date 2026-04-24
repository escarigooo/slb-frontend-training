using Microsoft.AspNetCore.Mvc;
using SLBFrontendTraining.Models;
using System.Diagnostics;

namespace SLBFrontendTraining.Controllers
{
    public class HomeController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }

        public IActionResult Privacy()
        {
            return View();
        }

        [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        public IActionResult Error()
        {
            return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
        }
        public IActionResult Campanha() 
        {
            return View();
        }

        public IActionResult Swippers()
        {
            return View("Swippers/Index");
        }

        public IActionResult SwippersBasic()
        {
            return View("Swippers/Basic");
        }

        public IActionResult SwippersAccessibility()
        {
            return View("Swippers/Accessibility");
        }

        public IActionResult SwippersAutoScroll()
        {
            return View("Swippers/AutoScroll");
        }

        public IActionResult RenovacaoPet()
        {
            return RedirectToAction("Pets", "RenovacaoPet");
        }
    }
}

