namespace SLBFrontendTraining.Models.RenovacaoPet
{
    public class RenovacaoPetSummaryViewModel
    {
        public int SelectedPetCount { get; init; }

        public decimal RenewalTotal { get; init; }

        public string RenewalTotalLabel { get; init; } = "0,00€";
    }
}

