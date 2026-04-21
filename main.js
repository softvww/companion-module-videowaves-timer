const { InstanceBase, runEntrypoint, InstanceStatus } = require('@companion-module/base');

class VideowavesTimerInstance extends InstanceBase {
	constructor(internal) {
		super(internal);
	}

	async init(config) {
		this.config = config;
		this.updateStatus(InstanceStatus.Ok);
		this.initActions();
	}

	async destroy() {
		this.log('debug', 'destroy');
	}

	async configUpdated(config) {
		this.config = config;
	}

	getConfigFields() {
		return [
			{
				type: 'textinput',
				id: 'host',
				label: 'Target IP (Timer App)',
				width: 8,
				default: '127.0.0.1',
			},
			{
				type: 'textinput',
				id: 'port',
				label: 'Target Port',
				width: 4,
				default: '1212',
			},
		];
	}

	initActions() {
		this.setActionDefinitions({
			start: {
				name: 'Start Timer',
				options: [],
				callback: async (event) => {
					this.oscSend(this.config.host, this.config.port, '/timer/start', []);
				},
			},
			stop: {
				name: 'Stop Timer',
				options: [],
				callback: async (event) => {
					this.oscSend(this.config.host, this.config.port, '/timer/stop', []);
				},
			},
			reset: {
				name: 'Reset Timer',
				options: [],
				callback: async (event) => {
					this.oscSend(this.config.host, this.config.port, '/timer/reset', []);
				},
			},
			set: {
				name: 'Set Timer (Minutes)',
				options: [
					{
						type: 'number',
						id: 'minutes',
						label: 'Minutes',
						default: 5,
						min: 1,
						max: 60,
					},
				],
				callback: async (event) => {
					this.oscSend(this.config.host, this.config.port, '/timer/set', [
						{
							type: 'i',
							value: event.options.minutes,
						},
					]);
				},
			},
		});
	}
}

runEntrypoint(VideowavesTimerInstance, []);
