<script>
    import { onMount } from "svelte";
    import { client } from "../lib/sanity";

    let downloadSection = null;

    const query = `*[_type == "downloadSection"][0]{
        heading,
        "imgSrc1": imgSrc1.asset->url,
        imgAlt1,
        "imgSrc2": imgSrc2.asset->url,
        imgAlt2,
        "imgSrc3": imgSrc3.asset->url,
        imgAlt3,
    }`;

    onMount(async () => {
        downloadSection = await client.fetch(query);
    });
</script>

{#if downloadSection}
    <div
        class="m-auto mt-10 flex max-w-[977px] flex-col items-center justify-between bg-purple-100 pb-0 pt-[44px] md:mt-[124px] md:flex-row md:rounded-2xl md:px-16 md:pb-0 md:pt-[44px]"
    >
        <div class="px-4 text-center text-3xl md:w-[350px]">
            <h2
                class="mb-9 text-2xl font-normal leading-[1.22] text-purple-900 md:text-left md:text-4xl"
            >
                {downloadSection.heading}
            </h2>
            <div
                class="flex items-center justify-center gap-[11px] md:justify-start"
            >
                <a href="/">
                    <img src={downloadSection.imgSrc1} alt={downloadSection.imgAlt1} />
                </a>
                <a href="/">
                    <img
                        src={downloadSection.imgSrc2}
                        alt={downloadSection.imgAlt2}
                    />
                </a>
            </div>
        </div>
        <img
            src={downloadSection.imgSrc3}
            alt="mobile-update"
            width="410"
            height="256"
            class="mt-[76px] hidden lg:block"
        />
        <img
            src={downloadSection.imgSrc3}
            alt="mobile-update"
            width="750"
            height="485"
            class="mt-[76px] block lg:hidden"
        />
    </div>
{/if}
