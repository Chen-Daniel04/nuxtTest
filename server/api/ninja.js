export default defineEventHandler(async (event) => {

    //api call with private key
    const response = await $fetch('https://api.fastforex.io/fetch-one?from=USD&to=EUR&api_key=e61861fa87-3a19b8064c-ta0tnn')

    return response
})