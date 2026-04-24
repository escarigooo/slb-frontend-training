namespace SLBFrontendTraining.Models.RenovacaoPet
{
    public class PagamentoStepViewModel
    {
        public IReadOnlyList<PetOptionViewModel> SelectedPets { get; init; } = [];

        public IReadOnlyList<OfferGroupViewModel> OfferGroups { get; init; } = [];

        public required RenovacaoPetSummaryViewModel Summary { get; init; }

        public string ShippingMethod { get; set; } = "Normal DHL (Entrega prevista a 6 de julho)";
        public string ShippingAddress1 { get; set; } = "Rua Principal, 50/5º Esq";
        public string ShippingAddress2 { get; set; } = "Margarida Ferreira";
        public string ShippingCost { get; set; } = "0,00€";

        public string PaymentMethod { get; set; } = "Débito 0345";
        public string PaymentVirtualWalletLabel { get; set; } = "Carteira Virtual (Saldo: 6,75€)";
        public string PaymentVirtualWalletValue { get; set; } = "6,75€";
    }
}

