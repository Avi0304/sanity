<script>
    import { onMount, onDestroy } from "svelte";

    export let title;
    export let description;
    export let image;
    export let imageAlt = "";
    export let features = [];
    export let imagePosition = "";

    let activeIndex = 0;
    let interval;

    onMount(() => {
        if (features.length > 0) {
            interval = setInterval(() => {
                activeIndex = (activeIndex + 1) % features.length;
            }, 5000);
        }
    });

    onDestroy(() => {
        clearInterval(interval);
    });

    $: currentFeature = features[activeIndex];
</script>

<div class="mx-auto scroll-offset max-w-[1000px] px-[16px] mt-16">
    <div
        class="flex flex-col lg:flex-row items-center gap-8 lg:gap-12"
        class:lg:flex-row-reverse={imagePosition === "right"}
    >
        <div class="flex-shrink-0">
            <img
                src={currentFeature?.image || image}
                alt={imageAlt}
                height="415"
                width="539"
                class="transition-all duration-500"
            />
        </div>

        <div class="flex-1 space-y-6 md:px-0 px-4">
            <div>
                <h2
                    class="text-2xl lg:text-3xl font-semibold text-gray-900 mb-3"
                >
                    {title}
                </h2>
                <p
                    class="text-base font-normal leading-6 tracking-[-0.16px] text-[#3D3D3D] opacity-75"
                >
                    {description}
                </p>
            </div>

            <div class="flex flex-col gap-6">
                {#each features as feature, i}
                    <!-- svelte-ignore a11y_no_static_element_interactions -->
                    <!-- svelte-ignore a11y_click_events_have_key_events -->
                    <div
                        class="relative flex flex-col pl-[22px] transition-opacity hover:cursor-pointer"
                        class:opacity-100={i === activeIndex}
                        class:opacity-50={i !== activeIndex}
                        onclick={() => (activeIndex = i)}
                    >
                        <h3
                            class="text-black text-lg font-semibold leading-[26.5px] tracking-[-0.18px]"
                        >
                            {feature.title}
                        </h3>
                        <p
                            class="text-black text-sm font-normal leading-[1.31rem] tracking-[-0.01em] text-gray-dark"
                        >
                            {feature.description}
                        </p>
                        {#if i === activeIndex}
                            <span
                                class="absolute left-0 top-0 h-full w-[4px] bg-purple-900 rounded"
                            ></span>
                        {/if}
                    </div>
                {/each}
            </div>

            <div>
                <button
                    class="inline-block px-4 py-2 ml-6 rounded-full border border-purple-800 bg-transparent text-purple-800 font-medium text-sm hover:bg-purple-50 hover:cursor-pointer transition"
                >
                    Learn more
                </button>
            </div>
        </div>
    </div>
</div>
