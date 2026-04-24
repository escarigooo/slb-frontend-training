using System.Globalization;
using SLBFrontendTraining.Models.RenovacaoPet;

namespace SLBFrontendTraining.Services
{
    public static class RenovacaoPetFakeBackend
    {
        private static readonly CultureInfo PortugueseCulture = new("pt-PT");

        public static PetsStepViewModel GetPetsStep()
        {
            return new PetsStepViewModel
            {
                Pets = GetPets()
            };
        }

        public static OfertasStepViewModel GetOfertasStep()
        {
            var pets = GetPets();
            var draft = GetCurrentDraft(pets);
            var selectedPets = pets
                .Where(pet => draft.SelectedPetIds.Contains(pet.Id) && !pet.IsDisabled)
                .ToList();
            var offerGroups = BuildOfferGroups(selectedPets, draft);
            var renewalTotal = selectedPets.Sum(pet => pet.PriceAmount);

            return new OfertasStepViewModel
            {
                SelectedPets = selectedPets,
                OfferGroups = offerGroups,
                Summary = new RenovacaoPetSummaryViewModel
                {
                    SelectedPetCount = selectedPets.Count,
                    RenewalTotal = renewalTotal,
                    RenewalTotalLabel = FormatCurrency(renewalTotal)
                }
            };
        }

        public static PagamentoStepViewModel GetPagamentoStep()
        {
            var ofertas = GetOfertasStep();

            return new PagamentoStepViewModel
            {
                SelectedPets = ofertas.SelectedPets,
                OfferGroups = ofertas.OfferGroups,
                Summary = ofertas.Summary,
                ShippingMethod = "Normal DHL (Entrega prevista a 6 de julho)",
                ShippingAddress1 = "Rua Principal, 50/5º Esq",
                ShippingAddress2 = "Margarida Ferreira",
                ShippingCost = "0,00€",
                PaymentMethod = "Débito 0345",
                PaymentVirtualWalletLabel = "Carteira Virtual (Saldo: 6,75€)",
                PaymentVirtualWalletValue = "6,75€"
            };
        }

        private static RenovacaoPetDraftViewModel GetCurrentDraft(IReadOnlyList<PetOptionViewModel> pets)
        {
            return new RenovacaoPetDraftViewModel
            {
                SelectedPetIds = pets
                    .Where(pet => pet.IsSelected && !pet.IsDisabled)
                    .Select(pet => pet.Id)
                    .ToList(),
                OfferSelections =
                [
                    new OfferSelectionViewModel
                    {
                        PetId = "becky",
                        OfferGroupId = "kit-avenal",
                        ProductId = "avenal-dog",
                        SelectedOptionValue = "puppy"
                    },
                    new OfferSelectionViewModel
                    {
                        PetId = "malu",
                        OfferGroupId = "kit-avenal",
                        ProductId = "avenal-cat",
                        SelectedOptionValue = "adult"
                    },
                    new OfferSelectionViewModel
                    {
                        PetId = "becky",
                        OfferGroupId = "cachecol",
                        ProductId = "mini-cachecol",
                        SelectedOptionValue = "s"
                    },
                    new OfferSelectionViewModel
                    {
                        PetId = "malu",
                        OfferGroupId = "cachecol",
                        ProductId = "mini-cachecol",
                        SelectedOptionValue = "m"
                    }
                ]
            };
        }

        private static IReadOnlyList<PetOptionViewModel> GetPets()
        {
            return
            [
                new PetOptionViewModel
                {
                    Id = "becky",
                    Name = "Becky",
                    Type = "Cão",
                    ImagePath = "~/images/renovacao-pet/animals/dog.jpg",
                    ImageAlt = "Becky",
                    MemberSinceLabel = "05/2025",
                    PriceLabel = "20,00€",
                    PriceAmount = 20,
                    SummaryCardImagePath = "~/images/renovacao-pet/brand/card-pet.png",
                    SummaryCardAlt = "Cartão Benfica Pet Becky",
                    IsSelected = true
                },
                new PetOptionViewModel
                {
                    Id = "marley",
                    Name = "Marley",
                    Type = "Ave",
                    ImagePath = "~/images/renovacao-pet/animals/marley.png",
                    ImageAlt = "Marley",
                    MemberSinceLabel = "05/2025",
                    PriceLabel = "20,00€",
                    PriceAmount = 20,
                    SummaryCardImagePath = "~/images/renovacao-pet/brand/card-pet.png",
                    SummaryCardAlt = "Cartão Benfica Pet Marley",
                    IsSelected = true
                },
                new PetOptionViewModel
                {
                    Id = "zeca",
                    Name = "Zeca",
                    Type = "Cão",
                    ImagePath = "~/images/renovacao-pet/animals/zeca.png",
                    ImageAlt = "Zeca",
                    MemberSinceLabel = "05/2025",
                    PriceLabel = "Renovado",
                    PriceAmount = 0,
                    SummaryCardImagePath = "~/images/renovacao-pet/brand/card-pet.png",
                    SummaryCardAlt = "Cartão Benfica Pet Zeca",
                    IsDisabled = true
                },
                new PetOptionViewModel
                {
                    Id = "malu",
                    Name = "Malu",
                    Type = "Gato",
                    ImagePath = "~/images/renovacao-pet/animals/cat.png",
                    ImageAlt = "Malu",
                    MemberSinceLabel = "05/2025",
                    PriceLabel = "20,00€",
                    PriceAmount = 20,
                    SummaryCardImagePath = "~/images/renovacao-pet/brand/card-pet.png",
                    SummaryCardAlt = "Cartão Benfica Pet Malu",
                    IsSelected = true
                },
                new PetOptionViewModel
                {
                    Id = "nina",
                    Name = "Nina",
                    Type = "Gato",
                    ImagePath = "~/images/renovacao-pet/animals/cat.png",
                    ImageAlt = "Nina",
                    MemberSinceLabel = "07/2025",
                    PriceLabel = "20,00€",
                    PriceAmount = 20,
                    SummaryCardImagePath = "~/images/renovacao-pet/brand/card-pet.png",
                    SummaryCardAlt = "Cartão Benfica Pet Nina",
                    IsSelected = true
                },
                new PetOptionViewModel
                {
                    Id = "thor",
                    Name = "Thor",
                    Type = "Cão",
                    ImagePath = "~/images/renovacao-pet/animals/dog.jpg",
                    ImageAlt = "Thor",
                    MemberSinceLabel = "08/2025",
                    PriceLabel = "20,00€",
                    PriceAmount = 20,
                    SummaryCardImagePath = "~/images/renovacao-pet/brand/card-pet.png",
                    SummaryCardAlt = "Cartão Benfica Pet Thor",
                    IsSelected = true
                },
                new PetOptionViewModel
                {
                    Id = "kiko",
                    Name = "Kiko",
                    Type = "Ave",
                    ImagePath = "~/images/renovacao-pet/animals/marley.png",
                    ImageAlt = "Kiko",
                    MemberSinceLabel = "09/2025",
                    PriceLabel = "20,00€",
                    PriceAmount = 20,
                    SummaryCardImagePath = "~/images/renovacao-pet/brand/card-pet.png",
                    SummaryCardAlt = "Cartão Benfica Pet Kiko",
                    IsSelected = true
                },
                new PetOptionViewModel
                {
                    Id = "simba",
                    Name = "Simba",
                    Type = "Gato",
                    ImagePath = "~/images/renovacao-pet/animals/zeca.png",
                    ImageAlt = "Simba",
                    MemberSinceLabel = "10/2025",
                    PriceLabel = "Renovado",
                    PriceAmount = 0,
                    SummaryCardImagePath = "~/images/renovacao-pet/brand/card-pet.png",
                    SummaryCardAlt = "Cartão Benfica Pet Simba",
                    IsDisabled = true
                }
            ];
        }

        private static IReadOnlyList<OfferGroupData> GetOfferGroups()
        {
            return
            [
                new OfferGroupData(
                    "kit-avenal",
                    "Kit Avenal",
                    "Seleciona o tipo de oferta para o teu animal de estimação."),
                new OfferGroupData(
                    "cachecol",
                    "Cachecol",
                    "Seleciona o tamanho da oferta para o teu animal de estimação.")
            ];
        }

        private static IReadOnlyList<OfferProductData> GetOfferProducts()
        {
            return
            [
                new OfferProductData(
                    "avenal-dog",
                    "kit-avenal",
                    "Ração para animal",
                    "Alimento seco e completo adequado para animais de todas as raças.",
                    "~/images/renovacao-pet/products/avena.png",
                    "Ração Avenal para cão",
                    "TIPO*",
                    ["Cão"],
                    [
                        new OfferOptionData("puppy", "Puppy"),
                        new OfferOptionData("adult", "Adulto"),
                        new OfferOptionData("senior", "Sénior")
                    ]),
                new OfferProductData(
                    "avenal-cat",
                    "kit-avenal",
                    "Ração para animal",
                    "Alimento seco e completo adequado para animais de todas as raças.",
                    "~/images/renovacao-pet/products/avena.png",
                    "Ração Avenal para gato",
                    "TIPO*",
                    ["Gato"],
                    [
                        new OfferOptionData("kitten", "Kitten"),
                        new OfferOptionData("adult", "Adulto"),
                        new OfferOptionData("senior", "Sénior")
                    ]),
                new OfferProductData(
                    "mini-cachecol",
                    "cachecol",
                    "Mini Cachecol Benfica Pet",
                    "Mini cachecol vermelho, sublimado com frase em branco.",
                    "~/images/renovacao-pet/products/scarf.png",
                    "Mini Cachecol Benfica Pet",
                    "TAMANHO*",
                    ["Cão", "Gato", "Ave"],
                    [
                        new OfferOptionData("s", "S"),
                        new OfferOptionData("m", "M"),
                        new OfferOptionData("l", "L")
                    ])
            ];
        }

        private static IReadOnlyList<OfferGroupViewModel> BuildOfferGroups(
            IReadOnlyList<PetOptionViewModel> selectedPets,
            RenovacaoPetDraftViewModel draft)
        {
            var groups = GetOfferGroups();
            var products = GetOfferProducts();

            return groups
                .Select(group => new OfferGroupViewModel
                {
                    Id = group.Id,
                    Title = group.Title,
                    Description = group.Description,
                    PetOffers = selectedPets
                        .SelectMany(pet => products
                            .Where(product => product.GroupId == group.Id && product.AvailableForPetTypes.Contains(pet.Type))
                            .Select(product => BuildPetOffer(pet, group, product, draft)))
                        .ToList()
                })
                .Where(group => group.PetOffers.Any())
                .ToList();
        }

        private static PetOfferViewModel BuildPetOffer(
            PetOptionViewModel pet,
            OfferGroupData group,
            OfferProductData product,
            RenovacaoPetDraftViewModel draft)
        {
            var selectedOption = draft.OfferSelections
                .FirstOrDefault(selection =>
                    selection.PetId == pet.Id &&
                    selection.OfferGroupId == group.Id &&
                    selection.ProductId == product.Id)
                ?.SelectedOptionValue;

            return new PetOfferViewModel
            {
                PetId = pet.Id,
                GroupTitle = group.Title,
                PetName = pet.Name,
                PetImagePath = pet.ImagePath,
                PetImageAlt = pet.ImageAlt,
                Product = new OfferProductViewModel
                {
                    Id = product.Id,
                    Name = product.Name,
                    Description = product.Description,
                    ImagePath = product.ImagePath,
                    ImageAlt = product.ImageAlt,
                    OptionLabel = product.OptionLabel,
                    Options = product.Options
                        .Select(option => new OfferOptionViewModel
                        {
                            Value = option.Value,
                            Label = option.Label,
                            IsSelected = option.Value == selectedOption
                        })
                        .ToList()
                }
            };
        }

        private static string FormatCurrency(decimal value)
        {
            return value.ToString("N2", PortugueseCulture) + "€";
        }

        private sealed record OfferGroupData(string Id, string Title, string Description);

        private sealed record OfferProductData(
            string Id,
            string GroupId,
            string Name,
            string Description,
            string ImagePath,
            string ImageAlt,
            string OptionLabel,
            IReadOnlyList<string> AvailableForPetTypes,
            IReadOnlyList<OfferOptionData> Options);

        private sealed record OfferOptionData(string Value, string Label);
    }
}

