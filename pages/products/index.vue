<template>
    <div>
        <div class="grid grid-cols-4 gap-5">
            <div v-for="p in products">
                <ProductCard :product="p"/>
            </div>
        </div>
    </div>
</template>

<script setup>
    definePageMeta({
        layout: 'products'
    });
 
    // fetch the products
   const { data: products } = await useFetch('https://fakestoreapi.com/products')

    useHead({
        title: "Products - NuxtTest",
        meta: [
            {
                name: 'description',
                content: 'Browse our collection of products and find the perfect one for you.'
            }
        ]
    });

</script>

<style scoped>

</style>