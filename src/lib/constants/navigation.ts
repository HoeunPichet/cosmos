export const NAV_ITEMS = [
	{ href: '/', label: 'Universe' },
	{ href: '/solar-system', label: 'Solar System' },
	{ href: '/journey', label: 'Journey' },
	{ href: '/atlas', label: 'Atlas' }
] as const;

export const MORE_NAV_ITEMS = [
	{ href: '/light-time', label: 'Light-Time' },
	{ href: '/scale', label: 'Scale' },
	{ href: '/playground', label: 'Playground' },
	{ href: '/radar', label: 'Radar' },
	{ href: '/observer', label: 'Observer' },
	{ href: '/photographer', label: 'Photographer' },
	{ href: '/passport', label: 'Passport' },
	{ href: '/phenomena', label: 'Phenomena' },
	{ href: '/time-machine', label: 'Time Machine' },
	{ href: '/earth', label: 'Earth' },
	{ href: '/exoplanets', label: 'Exoplanets' },
	{ href: '/asteroids', label: 'Asteroids' },
	{ href: '/discoveries', label: 'Discoveries' },
	{ href: '/gallery', label: 'Gallery' },
	{ href: '/missions', label: 'Missions' },
	{ href: '/compare', label: 'Compare' },
	{ href: '/collection', label: 'Collection' }
] as const;

export const ALL_NAV_ITEMS = [...NAV_ITEMS, ...MORE_NAV_ITEMS];
