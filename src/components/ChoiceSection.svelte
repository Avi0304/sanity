<script>
  import { onMount } from "svelte";
  import ProductCard from "./ProductCard.svelte";
  import { client } from "../lib/sanity";

  // const products = [
  //   {
  //     href: "/",
  //     imgSrc: "https://upstox.com/marketing-page-assets/home-page/mf.svg",
  //     imgAlt: "mutual_funds",
  //     title: "Mutual Funds",
  //   },
  //   {
  //     href: "/",
  //     imgSrc: "https://upstox.com/marketing-page-assets/home-page/stocks.svg",
  //     imgAlt: "stocks",
  //     title: "Stocks",
  //   },
  //   {
  //     href: "/",
  //     imgSrc: "https://upstox.com/marketing-page-assets/home-page/fno.svg",
  //     imgAlt: "Future Options",
  //     title: "Future Options",
  //   },
  //   {
  //     href: "/",
  //     imgSrc: "https://upstox.com/marketing-page-assets/home-page/commo.svg",
  //     imgAlt: "Commodities",
  //     title: "Commodities",
  //   },
  //   {
  //     href: "/",
  //     imgSrc: "https://upstox.com/marketing-page-assets/home-page/ipo.svg",
  //     imgAlt: "ipo",
  //     title: "IPO",
  //   },
  //   {
  //     href: "/",
  //     imgSrc: "https://upstox.com/marketing-page-assets/home-page/curr.svg",
  //     imgAlt: "Currencies",
  //     title: "Currencies",
  //   },
  // ];

  let choiceSection = null;

  const query = `*[_type == "choiceSection"][0]{
  heading,
  subHeading,
  buttonText,
  buttonLink,
  products[]{
    title,
    href,
    "imgSrc": img.asset->url,
    imgAlt
  }
}
`;

  onMount(async () => {
    choiceSection = await client.fetch(query);
    console.log(choiceSection);
    console.log(choiceSection.products);
  });
</script>

{#if choiceSection}
  <div
    class="m-auto mt-0 flex max-w-[977px] flex-col items-center justify-between"
  >
    <h2
      class="mb-2 max-w-[243px] text-center text-2xl font-normal leading-[130%] tracking-[-1.05px] text-black-2 md:max-w-full md:text-3xl"
    >
      {choiceSection?.heading}
    </h2>

    <p class="mb-6 text-center text-sm md:text-base text-gray-600">
      {choiceSection?.subHeading}
    </p>

    <button
      class="mb-16 rounded-3xl border border-purple-800 px-4 py-2 text-xs font-bold leading-4 text-purple-800 hover:bg-purple-900 hover:text-white hover:cursor-pointer"
    >
      {choiceSection?.buttonText}
    </button>

    <div
    class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-[1200px] mx-auto"
  >
    {#each choiceSection?.products as product}
      <ProductCard
        href={product?.href}
        imgSrc={product?.imgSrc}
        imgAlt={product?.imgAlt}
        title={product?.title}
      />
    {/each}
  </div>
  </div>
{/if}
