export function pushToast(
	message: string,
	type: 'success' | 'error' | 'info' = 'info',
	duration = 3000
) {
	window.dispatchEvent(new CustomEvent('toast', {
		detail: { message, type, duration }
	}));
}
