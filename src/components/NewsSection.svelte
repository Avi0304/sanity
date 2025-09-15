<script>
    import { ArrowRight } from "@lucide/svelte";
    import { ArrowLeft } from "lucide-svelte";
    import { client } from "../lib/sanity";
    import { onMount } from "svelte";

  
    let newsData = {
        heading: "Latest News",
        subHeading: "Get the Latest Market News at Your Fingertips",
        news: []
    };

    let currentIndex = 0;

    // fetch data on mount
    onMount(async () => {
        const query = `*[_type == "news"][0]{
          heading,
          subHeading,
          news[]{
            title,
            category,
            "imgSrc": imgSrc.asset->url,
            imgAlt
          }
        }`;

        const result = await client.fetch(query);
        if (result) newsData = result;
    });

    function next() {
        if (currentIndex + 3 < newsData.news.length) {
            currentIndex += 3;
        }
    }

    function prev() {
        if (currentIndex - 3 >= 0) {
            currentIndex -= 3;
        }
    }
</script>

<div
    class="mx-auto my-[64px] mb-[40px] flex flex-col max-w-[977px] items-center justify-center px-[16px] md:my-[124px]"
>
    <h2 class="mb-2 text-[32px] font-bold text-purple-900">
        {newsData.heading}
    </h2>
    <p
        class="mb-[42px] text-center text-md font-normal text-[#3d3d3d] leading-6 md:text-base"
    >
        {newsData.subHeading}
    </p>

    <div class="relative w-full px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {#each newsData.news.slice(currentIndex, currentIndex + 3) as news}
                <div
                    class="rounded-lg flex flex-col h-auto w-full bg-white shadow hover:shadow-md transition"
                >
                    <figure class="w-full h-48 sm:h-52 lg:h-56">
                        <img
                            src={news.imgSrc}
                            alt={news.imgAlt}
                            class="w-full h-full object-cover rounded-t-lg"
                        />
                    </figure>

                    <div class="px-4 py-3 flex flex-col flex-grow">
                        <p class="text-xs font-medium capitalize tracking-wide text-gray-600">
                            {news.category}
                        </p>
                        <h3 class="mt-1 text-base sm:text-lg font-semibold leading-6 text-gray-800">
                            {news.title}
                        </h3>
                    </div>
                </div>
            {/each}
        </div>

        <div class="mt-6 flex items-center justify-center gap-4">
            <button
                on:click={prev}
                class="w-9 h-9 rounded-full border border-purple-900 flex items-center justify-center hover:bg-purple-100 hover:cursor-pointer disabled:opacity-50"
                disabled={currentIndex === 0}
            >
                <ArrowLeft class="h-5 w-5 text-purple-900" />
            </button>

            <button
                on:click={next}
                class="w-9 h-9 rounded-full border border-purple-900 flex items-center justify-center hover:bg-purple-100 hover:cursor-pointer disabled:opacity-50"
                disabled={currentIndex + 3 >= newsData.news.length}
            >
                <ArrowRight class="h-5 w-5 text-purple-900" />
            </button>
        </div>
    </div>
</div>
