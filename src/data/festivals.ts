export interface Festival {
	title: string;
	date: string;
	location: string;
	description: string;
	image?: string;
	imageAlt?: string;
}

export const festivals: Festival[] = [
	{
		title: "Salakayan Festival",
		date: "February",
		location: "Miagao, Iloilo",
		description:
			"Miagao's annual celebration honors local history and community spirit through street dancing, music, and cultural performances.",
		image: "/images/salakayan-festival.png",
		imageAlt: "Salakayan Festival street dancers in colorful costumes",
	},
	{
		title: "Dinagyang Festival",
		date: "January",
		location: "Iloilo City",
		description:
			"A major Iloilo celebration featuring tribal dance performances, music, and devotion to the Santo Niño.",
	},
	{
		title: "Paraw Regatta Festival",
		date: "February",
		location: "Iloilo City",
		description:
			"A coastal festival centered on paraw sailing, celebrating the region's seafaring traditions and local communities.",
	},
	{
		title: "Tultugan Festival",
		date: "December",
		location: "Maasin, Iloilo",
		description:
			"A bamboo-themed town celebration featuring music, dance, and crafts rooted in local traditions.",
	},
];
