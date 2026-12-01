// Accrochage du mur de musée.
// Coordonnées en « unités de mur » (1 unité ≈ 1 px quand le mur est vu à l'échelle 1).
// x, y, w, h = la toile elle-même (sans le cadre).
// fx, fy = point d'intérêt de la toile (0→1), sur lequel la caméra se cale quand on zoome.
// side = côté de l'écran où s'affiche le panneau d'infos quand on est dans la toile.

export interface Tableau {
	id: string;
	n: string;
	section: string;
	titre: string;
	date: string;
	musee: string;
	src: string;
	x: number;
	y: number;
	w: number;
	h: number;
	fx: number;
	fy: number;
	side: 'left' | 'right';
}

export const tableaux: Tableau[] = [
	{
		id: 'voyageur',
		n: 'I',
		section: 'À propos',
		titre: 'Le Voyageur contemplant une mer de nuages',
		date: 'vers 1817',
		musee: 'Hamburger Kunsthalle',
		src: '/Images/musee/voyageur.jpg',
		x: 1335, y: 540, w: 330, h: 423,
		fx: 0.5, fy: 0.38,
		side: 'left',
	},
	{
		id: 'abbaye',
		n: 'II',
		section: 'Projets',
		titre: 'L’Abbaye dans une forêt de chênes',
		date: '1809 – 1810',
		musee: 'Alte Nationalgalerie, Berlin',
		src: '/Images/musee/abbaye.jpg',
		x: 520, y: 575, w: 560, h: 359,
		fx: 0.5, fy: 0.5,
		side: 'right',
	},
	{
		id: 'lune',
		n: 'III',
		section: 'Compétences',
		titre: 'Deux hommes contemplant la lune',
		date: '1819 – 1820',
		musee: 'Galerie Neue Meister, Dresde',
		src: '/Images/musee/lune.jpg',
		x: 2400, y: 525, w: 300, h: 240,
		fx: 0.42, fy: 0.5,
		side: 'right',
	},
	{
		id: 'falaises',
		n: 'IV',
		section: 'Parcours',
		titre: 'Falaises de craie sur l’île de Rügen',
		date: '1818',
		musee: 'Museum Oskar Reinhart, Winterthour',
		src: '/Images/musee/falaises.jpg',
		x: 1900, y: 585, w: 260, h: 336,
		fx: 0.5, fy: 0.55,
		side: 'left',
	},
	{
		id: 'fenetre',
		n: 'V',
		section: 'Contact',
		titre: 'Femme à la fenêtre',
		date: '1822',
		musee: 'Alte Nationalgalerie, Berlin',
		src: '/Images/musee/fenetre.jpg',
		x: 2445, y: 835, w: 210, h: 297,
		fx: 0.55, fy: 0.45,
		side: 'left',
	},
];

// Éléments du mur hors tableaux (titre de l'exposition, texte d'intro), pour cadrer la vue d'ensemble
export const titreMur = { x: 1490, y: 300 }; // centre du titre
export const introMur = { x: 90, y: 600, w: 340 };
export const SOL = 1300; // hauteur du sol
