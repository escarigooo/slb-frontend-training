namespace SLBFrontendTraining.Models.RenovacaoPet
{
    public class OfferProductViewModel
    {
        public required string Id { get; init; }

        public required string Name { get; init; }

        public required string Description { get; init; }

        public required string ImagePath { get; init; }

        public required string ImageAlt { get; init; }

        public required string OptionLabel { get; init; }

        public IReadOnlyList<OfferOptionViewModel> Options { get; init; } = [];
    }
}

