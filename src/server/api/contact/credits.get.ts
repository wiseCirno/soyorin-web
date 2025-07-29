export default defineEventHandler(async () => {
    try {
        return await useStorage().getItem('assets:server:credits.json');
    } catch (error) {
        console.error('[soyorin.api.contact.credits] - Failed to read or parse credits.json:', error);
    }
});