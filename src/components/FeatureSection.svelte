<script>
    import { onDestroy, onMount } from "svelte";
    import FeatureCard from "./FeatureCard.svelte";
    import { client, urlFor } from "../lib/sanity";
    import { TableCellsMergeIcon } from "@lucide/svelte";

    let featureSection = null;
    let tabs = [];
    let activeTab = "";
    let sectionRefs = {};

    function scrollCard(tabId) {
        const el = sectionRefs[tabId];
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
            activeTab = tabId;
        }
    }

    function handleScroll() {
        let current = activeTab;
        for (const tab of tabs) {
            const el = sectionRefs[tab.id];
            if (el) {
                const rect = el.getBoundingClientRect();
                if (rect.top <= 120 && rect.bottom >= 120) {
                    current = tab.id;
                }
            }
        }
        activeTab = current;
    }

    onMount(async () => {
        featureSection = await client.fetch(`*[_type == "featuresSection"][0]{
  tabs[]{
    id,
    label,
    title,
    description,
    "image": image.asset->url,
    imageAlt,
    imagePosition,
    features[]{
      title,
      description,
      "image": image.asset->url
    }
  },
  learnSection{
    title,
    description,
    items[]{
      title,
      description,
      "image": image.asset->url,
      link
    }
  }
}
`);


        if (featureSection) {
            tabs = featureSection.tabs.map((t) => ({
                id: t.id,
                label: t.label,
            }));
            activeTab = tabs[0]?.id;
        }

        window.addEventListener("scroll", handleScroll);
    });
    onDestroy(() => {
        window.removeEventListener("scroll", handleScroll);
    });
</script>

<section class="py-16 lg:py-14 bg-white">
    <div class="mx-auto max-w-[977px] px-[16px]">
        <!-- Desktop Tabs -->
        <div class="sticky top-[65px] z-50 bg-white shadow-md hidden lg:block">
            <div class="flex justify-center">
                <div class="flex bg-white rounded-lg">
                    {#each featureSection?.tabs as tab}
                        <a
                            href={`#${tab.id}`}
                            class={`px-[38px] py-6 text-xl font-semibold
                        ${
                            activeTab === tab.id
                                ? "text-purple-900"
                                : "text-gray-400 hover:text-purple-700"
                        }`}
                            on:click|preventDefault={() => scrollCard(tab.id)}
                        >
                            {tab.label}
                        </a>
                    {/each}
                    <a
                        href={`#learn`}
                        class={`px-[38px] py-6 text-xl font-semibold
                        ${
                            activeTab === "learn"
                                ? "text-purple-900"
                                : "text-gray-400 hover:text-purple-700"
                        }`}
                        on:click|preventDefault={() => scrollCard("learn")}
                    >
                        Learn
                    </a>
                </div>
            </div>
        </div>

        <!-- Mobile Title -->

        {#if featureSection}
            <div class="mb-2 lg:hidden">
                <h2
                    class="mb-2.5 mt-5 text-center text-2xl font-semibold leading-8 tracking-[-0.72px] text-gray-light-black"
                >
                    {featureSection?.tabs?.title}
                </h2>
                <p
                    class="mt-[10px] text-center text-sm font-normal leading-[21px] text-[#3D3D3D]"
                >
                    {featureSection?.tabs?.description}
                </p>
            </div>
        {/if}

        <!-- for mobile -->
        <div class="lg:hidden flex flex-col gap-6">
            {#each featureSection?.tabs as tab}
                <div id={tab.id}>
                    <FeatureCard
                        title={tab.title}
                        description={tab.description}
                        image={tab.image}
                        imageAlt={tab.imageAlt}
                        features={tab.features}
                        imagePosition={tab.imagePosition}
                    />
                </div>
            {/each}
        </div>

        <!-- desktop -->
        <div class="hidden lg:grid lg:grid-cols-1 lg:gap-8">
            {#each featureSection?.tabs as tab}
                <div class="scroll-mt-[120px]" bind:this={sectionRefs[tab.id]}>
                    <FeatureCard
                        title={tab.title}
                        description={tab.description}
                        image={tab.image}
                        imageAlt={tab.imageAlt}
                        features={tab.features}
                        imagePosition={tab.imagePosition}
                    />
                </div>
            {/each}
        </div>

        <div
            class="mx-auto max-w-[977px] px-4 pt-12 md:px-6 lg:pt-[124px]"
            id="learn"
            bind:this={sectionRefs["learn"]}
        >
            <div class="text-center">
                <h2 class="text-2xl md:text-3xl font-semibold text-gray-900">
                    {featureSection?.learnSection?.title}
                </h2>
                <p class="pb-6 pt-2 text-sm md:text-base text-gray-600">
                    {featureSection?.learnSection?.description}
                </p>
            </div>

            <div class="flex flex-col lg:flex-row gap-6">
                <div class="flex-1">
                    <a href="/">
                        <div
                            class="overflow-hidden rounded-lg flex lg:flex-col flex-row shadow hover:shadow-lg transition"
                        >
                            <figure
                                class="w-[170px] h-[180px] lg:w-full lg:h-full"
                            >
                                <img
                                    src={featureSection?.learnSection
                                        ?.items?.[0]?.image}
                                    alt={featureSection?.learnSection
                                        ?.items?.[0]?.title || "Feature Image"}
                                    class="w-full h-full object-cover"
                                />
                            </figure>
                            <div class="p-4 bg-purple-100">
                                <h3 class="text-lg font-semibold">
                                    {featureSection?.learnSection?.items?.[0]
                                        ?.title}
                                </h3>
                                <p class="text-gray-700 text-sm md:text-base">
                                    {featureSection?.learnSection?.items?.[0]
                                        ?.description ||
                                        "Online Sessions on risk management, Options Trading, Technical Analysis and more."}
                                </p>
                            </div>
                        </div>
                    </a>
                </div>

                <div class="flex-1 flex flex-col gap-6">
                    <a href="/">
                        <div
                            class="flex flex-row overflow-hidden rounded-lg shadow hover:shadow-lg transition"
                        >
                            <figure
                                class="w-[120px] sm:w-[170px] h-[150px] sm:h-[180px]"
                            >
                                <img
                                    src={featureSection?.learnSection
                                        ?.items?.[1]?.image}
                                    alt={featureSection?.learnSection
                                        ?.items?.[1]?.title}
                                    class="w-full h-full object-cover"
                                />
                            </figure>
                            <div class="flex-1 bg-purple-100 p-4 sm:p-6">
                                <h3 class="text-lg font-semibold">
                                    {featureSection?.learnSection?.items?.[1]
                                        ?.title}
                                </h3>
                                <p class="text-gray-700 text-sm md:text-base">
                                    {featureSection?.learnSection?.items?.[1]
                                        ?.description}
                                </p>
                            </div>
                        </div>
                    </a>

                    <a href="/">
                        <div
                            class="flex flex-row overflow-hidden rounded-lg shadow hover:shadow-lg transition"
                        >
                            <figure
                                class="w-[120px] sm:w-[170px] h-[150px] sm:h-[180px]"
                            >
                                <img
                                    src={featureSection?.learnSection
                                        ?.items?.[2]?.image}
                                    alt={featureSection?.learnSection
                                        ?.items?.[2]?.title}
                                    class="w-full h-full object-cover"
                                />
                            </figure>
                            <div class="flex-1 bg-purple-100 p-4 sm:p-6">
                                <h3 class="text-lg font-semibold">
                                    {featureSection?.learnSection?.items?.[2]
                                        ?.title}
                                </h3>
                                <p class="text-gray-700 text-sm md:text-base">
                                    {featureSection?.learnSection?.items?.[2]
                                        ?.description}
                                </p>
                            </div>
                        </div>
                    </a>
                </div>
            </div>
        </div>
    </div>
</section>
