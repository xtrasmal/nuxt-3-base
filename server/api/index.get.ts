export default defineEventHandler(async (event) => {
  // const config = useRuntimeConfig(event)

  const repo = await $fetch('https://chassiis.test')

  return repo
})
