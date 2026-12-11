export interface Landmark {
	title: string;
	location: string;
	description: string;
	image?: string;
	imageAlt?: string;
}

export const landmarks: Landmark[] = [
	{
		title: "Miagao Church",
		location: "Miagao, Iloilo, Philippines",
		description:
			"The Church of Santo Tomas de Villanueva is a UNESCO-listed Baroque fortress church celebrated for its sculpted facade and local motifs.",
		image: "/images/miagao-church-home.jpg",
		imageAlt: "Baroque facade of Miagao Church",
	},
	{
		title: "Iloilo Heritage Houses",
		location: "Iloilo City, Philippines",
		description:
			"Historic residences preserve the stories, craftsmanship, and architectural influences of Iloilo's communities.",
		image: "/images/heritage-houses-home.jpg",
		imageAlt: "Heritage-style residence in Iloilo",
	},
	{
		title: "Iloilo Coastal Landscapes",
		location: "Iloilo Province, Philippines",
		description:
			"A quiet stretch of shore with shaded seating and clear coastal water, showcasing Iloilo's seaside landscapes.",
		image: "/images/iloilo-coastal-beach.png",
		imageAlt: "Sandy Iloilo shoreline with shaded seating beside clear water",
	},
	{
		title: "Garin Farm",
		location: "San Joaquin, Iloilo, Philippines",
		description:
			"An agri-tourism and pilgrimage destination with farm activities, gardens, and a hilltop devotional site.",
	},
	{
		title: "San Joaquin Church",
		location: "San Joaquin, Iloilo, Philippines",
		description:
			"A 19th-century parish church known for its richly sculpted pediment depicting a historic battle scene.",
	},
	{
		title: "Guimbal Watchtower",
		location: "Guimbal, Iloilo, Philippines",
		description:
			"A stone coastal watchtower that recalls the town's role in the region's early coastal defenses.",
	},
	{
		title: "Tigbauan Church",
		location: "Tigbauan, Iloilo, Philippines",
		description:
			"The parish church of St. John of Sahagun features local religious art and a distinctive mosaic interior.",
	},
];
