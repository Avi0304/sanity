<script>
  export let href;
  export let imgSrc;
  export let imgAlt;
  export let title;
</script>

<a href={href} class="block">
<div
  class="flex flex-col items-center justify-between 
         w-[300px] sm:w-[350px] md:w-[288px] lg:w-[306px] 
         h-auto md:h-[230px] 
         rounded-lg bg-gray-100 p-4 md:p-6"
>

   
    <div class="flex items-center justify-center h-[120px] md:h-[200px] w-full">
      <img
        src={imgSrc}
        alt={imgAlt}
        class="max-h-full max-w-full object-contain"
      />
    </div>

    <div class="flex items-center justify-center mt-4">
      <p class="text-base md:text-lg font-semibold text-purple-900 text-center">
        {title}
      </p>
    </div>
  </div>
</a>
