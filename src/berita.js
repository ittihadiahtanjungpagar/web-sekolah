import { getCollection } from 'astro:content';
export const semuaBerita = async () => (await getCollection('berita', b => !b.data.draf)).sort((a, b) => b.data.tarikh - a.data.tarikh);
