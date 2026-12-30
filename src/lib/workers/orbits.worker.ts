import { positionsForDate } from '../science/orbits';

addEventListener('message', (event: MessageEvent<{ isoDate: string }>) => {
	const date = new Date(`${event.data.isoDate}T12:00:00Z`);
	postMessage({
		isoDate: event.data.isoDate,
		positions: Number.isNaN(date.getTime()) ? [] : positionsForDate(date)
	});
});
