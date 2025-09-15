<script>
    import { ArrowLeft, ArrowRight } from "lucide-svelte";
    import { client } from "../lib/sanity";
    import { onMount } from "svelte";

    let selected = 0;
    let currentIndex = 0;
    let testionmialsSection = null;

    let itemsPerView = 4;

    // ✅ fetch only the first testimonial document
    const query = `*[_type == "testimonial"][0]{
        heading,
        feedback[] {
            author,
            message
        }
    }`;

    onMount(async () => {
        testionmialsSection = await client.fetch(query);
    });

    function updateItemsPerView() {
        if (window.innerWidth < 640) {
            itemsPerView = 1;
        } else if (window.innerWidth < 1024) {
            itemsPerView = 2;
        } else {
            itemsPerView = 4;
        }
    }

    updateItemsPerView();
    window.addEventListener("resize", updateItemsPerView);

    function next() {
        if (
            currentIndex + itemsPerView <
            (testionmialsSection?.feedback?.length || 0)
        ) {
            currentIndex += 1;
            selected = currentIndex;
        }
    }

    function prev() {
        if (currentIndex > 0) {
            currentIndex -= 1;
            selected = currentIndex;
        }
    }
</script>

{#if testionmialsSection}
    <div>
        <h2
            class="text-center text-2xl md:text-3xl font-semibold mb-6 text-gray-800"
        >
            {testionmialsSection.heading}
        </h2>

        <div class="overflow-hidden w-full">
            <div
                class="flex md:gap-6 gap-0 transition-transform duration-700 ease-in-out"
                style="transform: translateX(-{currentIndex *
                    (100 / itemsPerView)}%);"
            >
                {#each testionmialsSection.feedback as testimonial, i (testimonial.author)}
                    <!-- svelte-ignore a11y_no_static_element_interactions -->
                    <!-- svelte-ignore a11y_click_events_have_key_events -->
                    <div
                        class="bg-gray-100 mt-6 rounded-2xl shadow
                        p-6 flex-shrink-0
                        w-11/12 sm:w-1/3 lg:w-1/4
                        transition-transform duration-500 cursor-pointer mx-4 md:mx-0"
                        class:-translate-y-5={selected === i}
                        onclick={() => (selected = i)}
                    >
                        <p class="font-medium text-gray-700 text-justify mb-4">
                            {testimonial.message}
                        </p>
                        <img
                            src="https://upstox.com/marketing-page-assets/upstox-home-page/dnt_icn-2.svg"
                            alt="quote"
                            width="47"
                            height="48"
                            class="mb-2 mt-2"
                        />
                        <span class="font-semibold text-gray-800"
                            >{testimonial.author}</span
                        >
                    </div>
                {/each}
            </div>
        </div>

        <div class="mt-6 flex items-center justify-center gap-5">
            <button
                onclick={prev}
                class="w-8 h-8 rounded-full border border-purple-900 flex items-center justify-center hover:bg-purple-50 disabled:opacity-50"
                disabled={currentIndex === 0}
            >
                <ArrowLeft class="h-5 w-5 text-purple-900" />
            </button>

            <button
                onclick={next}
                class="w-8 h-8 rounded-full border border-purple-900 flex items-center justify-center hover:bg-purple-50 disabled:opacity-50"
                disabled={currentIndex + itemsPerView >= (testionmialsSection?.feedback?.length || 0)}
            >
                <ArrowRight class="h-5 w-5 text-purple-900" />
            </button>
        </div>
    </div>
{/if}
