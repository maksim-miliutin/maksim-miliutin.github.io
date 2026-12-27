import { describe, expect, it } from 'vitest';
import { SHELVES, TALLY, WORKS } from '../say/content';

const told = WORKS.filter((one) => one.story !== undefined);

describe('the stories behind the work', () =>
{
	it('tells one for the projects that have something to tell', () =>
	{
		expect(told.map((one) => one.name).sort())
			.toEqual(['FileSweep', 'NetCheck', 'Netwatch', 'Obxod', 'PassageRéel', 'Plafond', 'ScanJustif', 'Sublayer']);
	});

	it('starts with the problem and ends with a lesson or the next step', () =>
	{
		for (const one of told)
		{
			const heads = (one.story ?? []).map((part) => part.head);
			const early = one.shelf === 'going' || one.figure.startsWith('v0.');

			expect(heads[0], one.name).toMatch(/problem|wanted|asked|what it|why/i);
			expect(heads[heads.length - 1], one.name)
				.toMatch(early ? /limitations|next/i : /learnt|learned/i);
		}
	});

	it('says something in every part, not a heading on its own', () =>
	{
		for (const one of told)
		{
			for (const part of one.story ?? [])
			{
				expect(part.body.length, `${one.name}: ${part.head}`).toBeGreaterThan(60);
			}
		}
	});

	it('keeps a story short enough to read in one sitting', () =>
	{
		for (const one of told)
		{
			expect((one.story ?? []).length, one.name).toBeLessThanOrEqual(8);
		}
	});

	it('gives every way in somewhere to go', () =>
	{
		for (const one of told)
		{
			for (const way of one.ways ?? [])
			{
				expect(way.href, `${one.name}: ${way.label}`).toMatch(/^https:/);
			}
		}
	});

	it('offers the code of anything it offers to download', () =>
	{
		for (const one of told)
		{
			const labels = (one.ways ?? []).map((way) => way.label);

			if (labels.length > 0)
			{
				expect(labels, one.name).toContain('Open code');
			}
		}
	});
});

describe('what makes a story worth reading', () =>
{
	it('carries a number somewhere, not only adjectives', () =>
	{
		for (const one of told)
		{
			const said = (one.story ?? []).map((part) => part.body).join(' ');

			expect(said, one.name).toMatch(
				/\d|one|two|three|four|five|six|eight|nine|ten|dozen|thousand/i);
		}
	});

	it('offers the code of every project whose code is open', () =>
	{
		const open = told.filter((one) => one.ways !== undefined);

		expect(open.map((one) => one.name))
			.toEqual(['Netwatch', 'Obxod', 'Sublayer', 'Plafond', 'PassageRéel', 'ScanJustif', 'FileSweep']);
	});
});

describe('the shelves', () =>
{
	it('puts every project on a shelf the page draws', () =>
	{
		for (const one of WORKS)
		{
			expect(SHELVES, one.name).toContain(one.shelf);
		}
	});

	it('keeps each shelf together, what is out at the top', () =>
	{
		const places = WORKS.map((one) => SHELVES.indexOf(one.shelf));

		expect(places).toEqual([...places].sort((a, b) => a - b));
	});

	it('counts seven shipped, which is what the tally claims', () =>
	{
		const shipped = WORKS.filter((one) => one.shelf === 'out');

		const claimed = TALLY.find((one) => one.label === 'shipped solo');

		expect(shipped.map((one) => one.name))
			.toEqual(['Bronyka Shop', 'Netwatch', 'Obxod', 'Sublayer', 'Plafond', 'PassageRéel', 'ScanJustif']);
		expect(claimed?.figure).toBe(String(shipped.length));
	});

	it('carries the android bypass among the work in progress', () =>
	{
		const mobile = WORKS.find((one) => one.name === 'obxod-mobile');

		expect(mobile?.shelf).toBe('going');
		expect(mobile?.ways?.[0]?.href).toContain('obxod-mobile');
	});

	it('keeps the React Native apps on a shelf of their own', () =>
	{
		const native = WORKS.filter((one) => one.shelf === 'mobile');

		expect(native.map((one) => one.name))
			.toEqual(['Trellis', 'Vydokh', 'Veilla', 'Pasmurno', 'Mira']);
	});
});
