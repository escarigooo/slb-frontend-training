using Microsoft.AspNetCore.Mvc;
using SLBFrontendTraining.Services;

namespace SLBFrontendTraining.Controllers
{
    public class RenovacaoPetController : Controller
    {
        public IActionResult Pets()
        {
            return View(RenovacaoPetFakeBackend.GetPetsStep());
        }

        public IActionResult Ofertas()
        {
            return View(RenovacaoPetFakeBackend.GetOfertasStep());
        }

        public IActionResult Pagamento()
        {
            return View(RenovacaoPetFakeBackend.GetPagamentoStep());
        }
    }
}

