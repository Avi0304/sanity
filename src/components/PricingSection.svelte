<script>
    import { ArrowRight } from "lucide-svelte";
    import { onMount } from "svelte";
    import { client } from "../lib/sanity";

    // const pricings = [
    //     {
    //         amount: "0",
    //         title: "Account Opening",
    //         description: "Demat + Trading Account Charges",
    //     },
    //     {
    //         amount: "0",
    //         title: "AMC*",
    //         description: "Account Maintenanace Charges",
    //     },
    //     {
    //         amount: "0",
    //         title: "Commissions",
    //         description: "For Mutual Funds and IPOs",
    //     },
    //     {
    //         amount: "20",
    //         title: "Brokerage*",
    //         description: "For Equity, F&O, Commodity and currency Trades",
    //     },
    // ];

    // const buttons = [
    //     { title: "Brokerage Calculator" },
    //     { title: "Margin Calculator" },
    //     { title: "SIP Calculator" },
    //     { title: "Mutual Fund Returns Calculator" },
    //     { title: "SWP Calculator" },
    // ];

    let priceSection = null;

    const query = `*[_type == "pricingSection"][0]{
  heading,
  buttonText,
  buttonLink,
  note,
  pricings[]{
    amount,
    title,
    description
  },
  calculators[]{
    title,
    link
  },
  exploreLink,
  "imageSrc": image.asset->url,
  imageAlt
}
`;

    onMount(async () => {
        priceSection = await client.fetch(query);
    });
</script>

{#if priceSection}
    <div
        class="relative m-auto mt-[64px] max-w-[977px] bg-purple-100 px-6 py-8 text-center md:mt-[124px] md:rounded-2xl md:px-10 md:py-[52px] md:pb-[124px]"
    >
        <h2
            class="mb-2.5 text-2xl font-medium capitalize leading-[130%] tracking-[-1.05px] text-purple-900 md:mb-6 md:text-3xl"
        >
            {priceSection?.heading}
        </h2>

        <button
            class="mb-8 rounded-3xl border border-purple-900 px-4 py-2 text-md font-medium capitalize leading-4 text-purple-900 hover:bg-purple-900 hover:text-white hover:cursor-pointer"
        >
            {priceSection?.buttonText}
        </button>

        <p
            class="mb-[36px] w-full text-center text-sm font-normal leading-6 tracking-[-0.16px] text-[#666] md:m-[22px] md:mt-[8px] md:text-base"
        >
            {priceSection?.note}
        </p>

        <div
            class="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 place-items-stretch"
        >
            {#each priceSection?.pricings as pricing}
                <div
                    class="flex flex-col rounded-[7px] bg-white px-3 py-6
             md:items-center md:justify-center md:px-4"
                >
                    <div
                        class="flex items-start justify-start gap-[3px] md:justify-center"
                    >
                        <span
                            class="pb-[5px] pt-4 text-[15px] font-semibold leading-[130%] tracking-[-1.75px] text-purple-900 md:pt-3 md:text-[28px] mr-1"
                            >₹</span
                        >
                        <span
                            class="pb-[5px] pt-3 text-[28px] font-bold leading-[130%] tracking-[-1.75px] text-purple-900 md:text-[38px]"
                            >{pricing.amount}</span
                        >
                    </div>

                    <h3
                        class="text-left text-base font-semibold leading-[26.5px] tracking-[-0.16px] text-[#61399F] md:text-center"
                    >
                        {pricing.title}
                    </h3>

                    <p
                        class="max-w-[179px] text-left text-xs font-normal leading-[130%] text-[#444] md:text-center"
                    >
                        {pricing.description}
                    </p>
                </div>
            {/each}
        </div>

        <div
            class="mt-[55px] flex max-w-[977px] flex-col items-center md:items-start"
        >
            <p
                class="text-center text-lg md:text-2xl font-semibold leading-[26.5px] tracking-[-0.24px] text-gray-800 md:text-left"
            >
                Calculate Brokerage & Margin Easily With These
            </p>

            <div
                class="mt-6 grid grid-col-2 sm:grid-cols-3 md:grid-cols-4 w-full gap-3"
            >
                {#each priceSection?.calculators as btn}
                    <button
                        class=" cursor-pointer rounded-[34px] bg-white px-4 py-2 text-base font-medium leading-5 text-purple-900 hover:bg-purple-900 hover:text-white"
                    >
                        {btn.title}
                    </button>
                {/each}
            </div>

            <div
                class="mt-6 flex w-full cursor-pointer items-center justify-center md:justify-start gap-2 text-sm font-bold leading-4 text-purple-900"
            >
                <p>Explore All Calculators</p>
                <ArrowRight class="w-4 h-4" />
            </div>

            <div class="absolute bottom-0 right-0 lg:block hidden">
                <img src={priceSection.imageSrc} alt={priceSection.imageAlt} />
            </div>
        </div>
    </div>
{/if}
