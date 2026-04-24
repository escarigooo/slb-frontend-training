namespace SLBFrontendTraining.Models.RenovacaoPet
{
    public class OfferGroupViewModel
    {
        public required string Id { get; init; }

        public required string Title { get; init; }

        public required string Description { get; init; }

        public IReadOnlyList<PetOfferViewModel> PetOffers { get; init; } = [];
    }
}

