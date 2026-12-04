import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	QIITA_API_TOKEN: {
		schema: (value) => value
	}
});
