export class Startgame extends Phaser.Scene {
    constructor() {
        super('Startgame');
    }

    preload() {
        this.load.image('button', 'assets/Enemies/cloud.png');
        this.load.image('background', 'assets/Background/background.jpg');
    }

    create() {
        this.background = this.add.tileSprite(860, 482, 0, 0, 'background');
        this.add.text(860, 150, 'Willkommen zum Spiel!', { fontSize: '48px', fill: '#000' }).setOrigin(0.5);

        // Normal Mode Button
        let normalButton = this.add.sprite(860, 400, 'button').setInteractive();
        this.add.text(860, 400, 'Normal Mode', { fontSize: '24px', fill: '#000' }).setOrigin(0.5);
        normalButton.on('pointerdown', () => {
            this.scene.start('Start'); // Start.js
        });

        // Hard Mode Button
        let hardButton = this.add.sprite(860, 550, 'button').setInteractive();
        this.add.text(860, 550, 'Hard Mode', { fontSize: '24px', fill: '#000' }).setOrigin(0.5);
        hardButton.on('pointerdown', () => {
            this.scene.start('StartHard'); // StartHard.js
        });

        // Settings Button
        let settings = this.add.sprite(860, 700, 'button').setInteractive();
        this.add.text(860, 700, 'Einstellungen', { fontSize: '24px', fill: '#000' }).setOrigin(0.5);
        settings.on('pointerdown', () => {
            this.scene.start('SettingsMenu'); // SettingsMenu.js
        });

        // ENTER = Normal Mode
        this.input.keyboard.on('keydown-ENTER', () => {
            this.scene.start('Start');
        });

        // H = Hard Mode
        this.input.keyboard.on('keydown-H', () => {
            this.scene.start('StartHard');
        });

        // ESC = Settings Menu
        this.input.keyboard.on('keydown-ESC', () => {
            this.scene.start('SettingsMenu'); // SettingsMenu.js
        });

    }
}
