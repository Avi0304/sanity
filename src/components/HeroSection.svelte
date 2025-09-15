<script>
    import { onDestroy, onMount } from "svelte";
    import PhoneInput from "./PhoneInput.svelte";
    import TrustIndicator from "./TrustIndicator.svelte";
    import { client, urlFor } from "../lib/sanity";

    // let images = ["/img1.webp", "/img2.webp", "/img3.webp"];
    // let currentIndex = 0;
    // let interval;

    // onMount(() => {
    //     interval = setInterval(() => {
    //         currentIndex = (currentIndex + 1) % images.length;
    //     }, 2000);

    //     return () => clearInterval(interval);
    // });

    // onDestroy(() => clearInterval(interval));

    let hero = null;
    let currentIndex = 0;
    let interval;

    onMount(async () => {
        hero = await client.fetch(`*[_type=="heroSection"][0]{
    mainHeading,
    subHeading,
    backgroundImage,
    carouselImages,
    logoImage
  }`);

        if (hero?.carouselImages) {
            interval = setInterval(() => {
                currentIndex = (currentIndex + 1) % hero.carouselImages.length;
            }, 2000);
        }
    });

    onDestroy(() => clearInterval(interval));
</script>

<section
    class="mx-auto mb-[44px] flex min-h-[502px] w-full items-center overflow-hidden bg-cover bg-no-repeat"
    style="background-image: url({hero
        ? urlFor(hero.backgroundImage).url()
        : '/home.webp'})"
>
    <div
        class="mx-auto flex w-full flex-col items-center md:flex-row max-w-[1280px] mt-8"
    >
        <div
            class="z-10 flex w-full px-4 pt-[46px] md:mb-0 md:w-7/12 md:pl-9 md:pt-[25px]"
        >
            <div class="flex w-full flex-col">
                <div class="mb-7 w-full">
                    <h2
                        class="flex w-full justify-center text-center text-[38px] font-semibold leading-[44px] tracking-[-1.28px] text-orange-200
                   md:justify-start md:text-left md:text-[64px] md:leading-[110%]
                   xl:text-[84px] xl:tracking-[-1.68px]"
                    >
                        {hero?.mainHeading}
                    </h2>

                    <h1
                        class="mt-4 flex justify-center text-[20px] font-normal leading-[150%] tracking-[-0.2px] text-white
                   md:mt-2 md:justify-start md:text-[24px] md:leading-[110%]
                   xl:text-[48px] xl:font-semibold xl:tracking-[-0.96px]"
                    >
                        {hero?.subHeading}
                    </h1>

                    <PhoneInput />
                    <TrustIndicator />
                </div>
            </div>
        </div>

        <div
            class="relative w-full overflow-hidden
           mt-0 md:mt-8
           h-[220px] sm:h-[300px] md:h-[400px] lg:h-[500px] xl:h-[500px]
           md:w-7/12 lg:mr-10 md:mr-0"
        >
            {#if hero?.carouselImages}
                {#each hero.carouselImages as img, i}
                    <div
                        class="absolute inset-0 transition-all duration-700 ease-in-out"
                        class:opacity-100={currentIndex === i}
                        class:opacity-0={currentIndex !== i}
                    >
                        <img
                            src={urlFor(img).url()}
                            alt="carousel-image-{i}"
                            class="w-full h-full object-contain rounded-lg"
                        />
                    </div>
                {/each}
            {/if}

            {#if hero?.logoImage}
                <div
                    class="absolute bottom-10 right-4 md:bottom-25 md:right-0 z-[10] flex items-end"
                >
                    <img
                        src={urlFor(hero.logoImage).url()}
                        alt="independence-logo"
                        class="h-[60px] sm:h-[80px] md:h-[100px] lg:h-[120px] object-contain"
                    />
                </div>
            {/if}
        </div>
    </div>
</section>
