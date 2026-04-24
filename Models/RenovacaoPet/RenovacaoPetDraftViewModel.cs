namespace SLBFrontendTraining.Models.RenovacaoPet
{
    public class RenovacaoPetDraftViewModel
    {
        public IReadOnlyList<string> SelectedPetIds { get; init; } = [];

        public IReadOnlyList<OfferSelectionViewModel> OfferSelections { get; init; } = [];
    }
}

