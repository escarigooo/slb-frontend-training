namespace SLBFrontendTraining.Models.RenovacaoPet
{
    public class OfertasStepViewModel
    {
        public IReadOnlyList<PetOptionViewModel> SelectedPets { get; init; } = [];

        public IReadOnlyList<OfferGroupViewModel> OfferGroups { get; init; } = [];

        public required RenovacaoPetSummaryViewModel Summary { get; init; }
    }
}

