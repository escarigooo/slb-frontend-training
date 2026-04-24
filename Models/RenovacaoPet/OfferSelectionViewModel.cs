namespace SLBFrontendTraining.Models.RenovacaoPet
{
    public class OfferSelectionViewModel
    {
        public required string PetId { get; init; }

        public required string OfferGroupId { get; init; }

        public required string ProductId { get; init; }

        public string? SelectedOptionValue { get; init; }
    }
}

