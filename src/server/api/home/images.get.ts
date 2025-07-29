export default defineEventHandler(async () => {
    try {
        return await useStorage().getItem('assets:server:sources:home.images.json');
    } catch (error) {
        console.error('[soyorin.api.home.images] - Failed to read or parse home.images.json:', error);
    }
});