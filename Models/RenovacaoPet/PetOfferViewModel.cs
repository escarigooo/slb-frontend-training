namespace SLBFrontendTraining.Models.RenovacaoPet
{
    public class PetOfferViewModel
    {
        public required string PetId { get; init; }

        public required string GroupTitle { get; init; }

        public required string PetName { get; init; }

        public required string PetImagePath { get; init; }

        public required string PetImageAlt { get; init; }

        public required OfferProductViewModel Product { get; init; }
    }
}

