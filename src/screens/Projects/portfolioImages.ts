function downloadUrl(file: string, token: string) {
    const objectName = encodeURIComponent(`portfolio/${file}`);
    return `https://firebasestorage.googleapis.com/v0/b/presentcard-3ed05.firebasestorage.app/o/${objectName}?alt=media&token=${token}`;
}

export const portfolioImages = {
    pokedex: downloadUrl('pokedex.png', 'cf4cea6c-7e2d-48ca-b7ff-d3579faabce3'),
    presentCard: downloadUrl('presentcard.png', '0d41e524-6b06-4086-8287-5f68b9aa9ea8'),
    publicis: downloadUrl('publicis.png', '3c41f83d-f113-46c3-8fcb-255fdf63309b'),
    kidsSpiritualUniverse: downloadUrl('ksu.png', '379786c1-eefd-47b7-9fec-f8d6b039decb'),
    baseBlocks: downloadUrl('baseblocks.png', '10861763-1601-4cbb-8afe-3abd6322f8a3'),
    andersen: downloadUrl('andersen.png', 'c2b2857f-8890-46e4-95e0-207a89987fb7'),
};
