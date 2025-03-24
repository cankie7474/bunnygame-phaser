export class Startgame extends Phaser.Scene {
    constructor() {
        super('Startgame');
    }

    preload() {
        // Hier kannst du Grafiken und Ressourcen für das Startmenü laden
        this.load.image('button', 'assets/Enemies/cloud.png'); // Beispiel für einen Button
        this.load.image('background', 'assets/Background/background.jpg');
    }

      startGame() {
        console.log('Das Spiel wird gestartet...');
        this.scene.start('Start'); // Wechselt zur Spielszene
    }

    create() {

        this.background = this.add.tileSprite(860, 482, 0, 0, 'background');

        // Hintergrundtext für das Menü
        this.add.text(860, 200, 'Willkommen zum Spiel!', { fontSize: '32px', fill: '#000' }).setOrigin(0.5);

        // Start-Button hinzufügen
        let startButton = this.add.sprite(860, 482, 'button').setInteractive();

        // Klick- oder Touch-Ereignis für den Start-Button
        startButton.on('pointerdown', () => {
            this.startGame();
        });

        // Text für den Start-Button
        this.add.text(860, 482, 'Start', { fontSize: '24px', fill: '#000' }).setOrigin(0.5);

        // Drücke eine Taste, um das Spiel zu starten
        this.input.keyboard.on('keydown-ENTER', () => {
            this.startGame();
        });
    }
}