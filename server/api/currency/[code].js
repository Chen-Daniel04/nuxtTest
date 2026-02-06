export default defineEventHandler(async (event) => {
    const { code} = event.context.params
    const { currencyKey } = useRuntimeConfig()
    const uri = `https://api.fastforex.io/fetch-one?from=USD&to=EUR&api_key=${currencyKey}&to=${code}`
    const response = await $fetch(uri)
    return response
})