namespace SLBFrontendTraining.Models.RenovacaoPet
{
    public class PetOptionViewModel
    {
        public required string Id { get; init; }

        public required string Name { get; init; }

        public required string Type { get; init; }

        public required string ImagePath { get; init; }

        public required string ImageAlt { get; init; }

        public required string MemberSinceLabel { get; init; }

        public required string PriceLabel { get; init; }

        public decimal PriceAmount { get; init; }

        public required string SummaryCardImagePath { get; init; }

        public required string SummaryCardAlt { get; init; }

        public bool IsSelected { get; init; }

        public bool IsDisabled { get; init; }
    }
}

