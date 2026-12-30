import { defineEnvVars } from '@sveltejs/kit/env';

const optional = (input: string | undefined) => input;

export const variables = defineEnvVars({
	PUBLIC_NASA_API_KEY: { public: true, schema: optional }
});
