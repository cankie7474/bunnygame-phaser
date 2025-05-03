export class StartHard extends Phaser.Scene {
    platforms;
    cursors;
    player;
    carrots;
    platformCounter = 0;
    score = 0;
    scoreText;
    background;
    maxPlatforms = 3;
    minPlatformDistance = 150;
    gameOver = false;
    gameOverText;
    highscore = 0;
    speedFactor = 1;
    speedFactorText;
    powerUps;
    flyingEnabled = false;
    flyTimer = null;
    flyText;

    constructor() {
        super('StartHard');
    }

    preload() {
        this.load.image('background', 'assets/Background/background.jpg');
        this.load.spritesheet('bunny', 'assets/bunny_spreadsheet.png', {
            frameWidth: 120,
            frameHeight: 207
        });
        this.load.image('bunny_jump', 'assets/Players/bunny1_jump.png');
        this.load.image('ground', 'assets/Environment/ground_grass.png');
        this.load.image('smallground', 'assets/Environment/ground_grass_small.png');
        this.load.image('brokenground', 'assets/Environment/ground_grass_small_broken.png');
        this.load.image('carrot', 'assets/Items/carrot_gold.png');
        this.load.audio('collect', 'assets/Audio/collect.mp3');
        this.load.audio('jump', 'assets/Audio/jump.mp3');
        this.load.audio('speedfactor', 'assets/Audio/speedfactor.mp3');
        this.load.audio('backgroundsong', 'assets/Audio/backgroundsong.mp3');
        this.load.image('powerup', 'assets/Items/powerup_wings.png');
        this.load.image('spike', 'assets/Environment/spike_top.png');
        this.load.image('lava', 'assets/Environment/lava.png');
    }

    create() {

        this.gameOver = false;
        this.score = 0;
        this.speedFactor = 1.8;
        this.scoreText = this.add.text(16, 16, 'Score: 0', { fontSize: '32px', fill: '#000' });

        this.background = this.add.tileSprite(0, 0, 1722, 964, 'background');
        this.background.setOrigin(0, 0);

        // Boden anpassen
        this.platforms = this.physics.add.group({
            immovable: true, // Alle Plattformen sind unbeweglich
            allowGravity: false // Keine Schwerkraft auf den Plattformen
        });

        this.platforms.create(350, 450, 'ground');
        this.platforms.create(1200, 400, 'ground');
        this.platforms.create(1800, 600, 'ground');

        for (let i = 0; i < this.maxPlatforms; i++) {
            this.createGround();
        }


        this.deathZone = this.physics.add.staticGroup();

        // 1) Scale-Faktor deklarieren (muss zum Aufruf von .setScale() passen)
        const scale = 1.625;

        // 2) Original-Bildbreite auslesen (hier 1059px)
        const src = this.textures.get('lava').getSourceImage();
        const tileW = src.width * scale; // 1059 * 1.625

        // 3) Wie viele Tiles brauchst du, damit bei Wrap-Around nie ein Loch bleibt?
        const count = Math.ceil(this.scale.width / tileW) + 1;

        // 4) deathZone mit dynamischem Offset aufbauen
        this.deathZone = this.physics.add.staticGroup();
        for (let i = 0; i < count; i++) {
            this.deathZone.create(i * tileW, 935, 'lava')
                .setScale(scale)
                .refreshBody();
            }

        // add player
        this.player = this.physics.add.sprite(350, 350, 'bunny');
        this.player.setScale(0.5);
        this.player.setCollideWorldBounds(true);

        // add collider
        this.physics.add.collider(this.player, this.platforms);
        this.physics.add.collider(this.player, this.deathZone, this.handleGameOver, null, this);

        this.anims.create({
            key: 'left',
            frames: this.anims.generateFrameNumbers('bunny', { start: 1, end: 2 }),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: 'right',
            frames: this.anims.generateFrameNumbers('bunny', { start: 3, end: 4 }),
            frameRate: 10,
            repeat: -1
        });
        this.anims.create({
            key: 'turns',
            frames: [{ key: 'bunny', frame: 0 }]
        });
        this.anims.create({
            key: 'jump',
            frames: [{ key: 'bunny_jump'}]
        });
        this.anims.create({
            key: 'godown',
            frames: [{ key: 'bunny_jump'}]
        });

        this.cursors = this.input.keyboard.createCursorKeys();

        this.carrots = this.add.group({
            allowGravity: false
        });

        this.carrots = this.physics.add.group();

        this.physics.add.collider(this.carrots, this.platforms);
        this.physics.add.overlap(this.player, this.carrots, this.collectCarrots, null, this);


        this.spikes = this.physics.add.group({
            allowGravity: false,
            immovable: true
        });
        this.physics.add.overlap(this.player, this.spikes, this.hitSpike, null, this);

        
        this.scoreText = this.add.text(16, 16, 'Score: 0', { fontSize: '32px', fill: '#000' });

        this.powerUps = this.physics.add.group();
        this.physics.add.overlap(this.player, this.powerUps, this.collectPowerUp, null, this);

        this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

        this.time.addEvent({
            delay: 10000,
            callback: this.spawnPowerUp,
            callbackScope: this,
            loop: true
        });

        this.powerUpText = this.add.text(16, 60, '', {
            fontSize: '24px',
            fill: '#000',
            padding: { x: 5, y: 5 }
        });
        this.powerUpText.setScrollFactor(0);
        this.powerUpText.setVisible(false);

        this.speedText = this.add.text(16, 100, '', {
            fontSize: '28px',
            fill: '#000',
            padding: { x: 5, y: 5 },
            stroke: '#ffffff',
            strokeThickness: 2
        });
        this.speedText.setVisible(false);

        this.gameStarted = false;

        const { width, height } = this.cameras.main;
        this.startText = this.add.text(
        width / 2,
        height / 2,
        'Drücke eine Taste, um zu starten',
        { fontSize: '28px', fill: '#000', align: 'center' }
        ).setOrigin(0.5); 

        this.input.keyboard.once('keydown', () => {
        this.gameStarted = true;
        this.startText.setVisible(false);
        this.musicOn = this.registry.get('musicOn') ?? true;
        this.music = this.sound.add('backgroundsong', { loop: true });
        if (this.musicOn) {
        this.music.play();
        }

        // Lokale Kopie der SFX-Flag
        this.sfxOn = this.registry.get('sfxOn') ?? true;
        });       
    }

    createGround() {
        if (this.platforms.getChildren().length >= this.maxPlatforms) {
            return; // Wenn bereits 3 Plattformen existieren, nichts tun
        }

        let lastPlatformY = this.platforms.getChildren().length > 0
            ? this.platforms.getChildren()[this.platforms.getChildren().length - 1].y
            : 0;

        let randomHeight = 0;
        if (lastPlatformY > 650) {
            randomHeight = Phaser.Math.Between(lastPlatformY - 200, 650);
        } else if (lastPlatformY < 300) {
            randomHeight = Phaser.Math.Between(lastPlatformY, lastPlatformY + 200);
        } else {
            randomHeight = Phaser.Math.Between(lastPlatformY - 150, lastPlatformY + 200);
        }

        // Wenn keine Plattformen existieren, setze die erste Plattform zufällig
        let lastPlatformX = this.platforms.getChildren().length > 0
            ? this.platforms.getChildren()[this.platforms.getChildren().length - 1].x
            : 0; // Wenn keine Plattform existiert, beginne bei 0

        let randomX = 0;
        if (this.platforms.getChildren().length < 2) {
            randomX = Phaser.Math.Between(lastPlatformX + 450, 2000);
        } else {
            randomX = Phaser.Math.Between(lastPlatformX + 900, 2000);
        }

        // Erstelle Boden auf der rechten Seite des Bildschirms
        const platform = this.add.sprite(randomX, randomHeight, 'ground');
        this.physics.add.existing(platform);

        // Füge den Boden der Gruppe hinzu
        this.platforms.add(platform);

        this.platformCounter++;

        platform.hasCarrot = false;


        // Bei jeder 5. Plattform Karotte erzeugen
        if (this.platformCounter % 3 === 0) {
            const carrot = this.carrots.create(platform.x, platform.y - 150, 'carrot');
            carrot.setScale(0.75); // falls zu groß
            platform.hasCarrot = true;
            carrot.platformRef = platform; // carrot an Plattform koppeln
            carrot.body.allowGravity = false;
        }

        // Spike nur, wenn KEINE Karotte drauf ist
        if (!platform.hasCarrot && Phaser.Math.Between(0, 100) < 40) {
        const spike = this.spikes.create(platform.x, 0, 'spike')
        .setScale(0.75)
        .setOrigin(0.5, 1)
        .setDepth(1);
        

        // Genau auf der Oberkante der Plattform platzieren
        spike.y = platform.y - platform.displayHeight / 2;
        spike.platformRef = platform;
}

    }

    spawnPowerUp() {
        const x = Phaser.Math.Between(1300, 1600); // zufällige X-Position
        const powerUp = this.powerUps.create(x, 0, 'powerup');
        powerUp.setVelocityY(100); // nach unten fallen
        powerUp.setScale(0.75);
    }

    fly() {
        this.flyingEnabled = false; // direkt deaktivieren, damit es nicht mehrmals geht

        // Deaktiviere Schwerkraft
        this.player.body.allowGravity = false;
        this.player.setVelocityY(-200);
        this.player.anims.play('jump', true);

        // Nach 3 Sekunden normalisieren
        this.time.delayedCall(3000, () => {
            this.player.body.allowGravity = true;
        }, [], this);
    }

    collectPowerUp(player, powerUp) {
        powerUp.destroy();
        this.flyingEnabled = true;

        this.powerUpText.setText('🕊️ Flügel aktiviert! 5 Sekunden Fliegen!');
        this.powerUpText.setVisible(true);

        if (this.flyTimer) this.flyTimer.remove();

        this.flyTimer = this.time.delayedCall(5000, () => {
            this.flyingEnabled = false;
            this.powerUpText.setVisible(false);
            console.log('Power-Up ist abgelaufen');
        }, [], this);
    }

    handleGameOver() {
        if (this.gameOver) return;

        console.log('Game Over');
        this.gameOver = true;
        if (this.score > this.highscore) {
            this.highscore = this.score;
        }

        this.physics.pause();
        this.player.anims.stop();
        this.flyingEnabled = false;
        this.flyTimer = null;
        this.player.setTint(0xff0000);

        const cam = this.cameras.main;

        // Einfacher dunkler Hintergrund
        this.add.rectangle(
            cam.scrollX + cam.width / 2,
            cam.scrollY + cam.height / 2,
            cam.width,
            cam.height,
            0x000000,
            0.5
        ).setOrigin(0.5);

        // Weißer Text drüber
        this.gameOverText = this.add.text(
            cam.scrollX + cam.width / 2,
            cam.scrollY + cam.height / 2,
            `Game Over\n\nScore: ${this.score}\nHighscore: ${this.highscore}\n\nDrücke R zum Neustart\n\nDrücke M für das Menü`,
            { fontSize: '32px', fill: '#fff', align: 'center' }
        ).setOrigin(0.5);

        this.input.keyboard.once('keydown-R', () => {
            this.music.stop();
            this.scene.restart();
        });

        this.input.keyboard.on('keydown-M', () => {
            this.music.stop(); // Musik beenden (falls aktiv)
            this.scene.start('Startgame'); // zurück zum Hauptmenü
        });
    }

    collectCarrots(player, carrot) {
        carrot.disableBody(true, true);
        this.score += 10;
        this.scoreText.setText('Score: ' + this.score);

        if (this.score % 50 === 0) {
            this.speedFactor *= 1.1;
            console.log(`Tempo erhöht auf ${this.speedFactor}`);

            // 📢 Text anzeigen
            this.speedText.setText('Tempo erhöht!');
            this.speedText.setVisible(true);

            // Nach 2 Sekunden wieder ausblenden
            this.time.delayedCall(2000, () => {
                this.speedText.setVisible(false);
            }, [], this);
        }
    }

    hitSpike(player, spike) {
        if (this.gameOver) return;

        this.player.setTint(0xff0000);
        this.physics.pause();
        this.player.anims.stop();
        // this.sound.play('sound'); // sound für schmerz noch einfügen
        this.time.delayedCall(500, () => this.handleGameOver(), [], this);
    }

    update(time, delta) {

        if (!this.gameStarted || this.gameOver) {
            return;
        }

        // Umrechnung von Millisekunden auf Sekunden
        const deltaSeconds = delta / 1000;

        // Geschwindigkeit in Pixeln pro Sekunde
        const backgroundSpeed = 180; // z.B. 100 Pixel pro Sekunde
        const platformSpeed = 180;   // z.B. 300 Pixel pro Sekunde
        const lavaSpeed = 180;       // gleiche Geschwindigkeit wie Plattformen

        // Hintergrund bewegen
        this.background.tilePositionX += backgroundSpeed * deltaSeconds * this.speedFactor;

        // Lava bewegen
        this.deathZone.getChildren().forEach((lava) => {
            lava.x -= lavaSpeed * deltaSeconds * this.speedFactor;

            if (lava.x < -lava.width * lava.scaleX) {
                const rightmost = this.deathZone.getChildren().reduce((right, curr) => {
                    return (curr.x > right.x) ? curr : right;
                }, { x: -Infinity });

                lava.x = rightmost.x + lava.width * lava.scaleX;
            }

            lava.refreshBody();
        });

        // Plattformen bewegen
        this.platforms.getChildren().forEach(function(ground) {
            ground.x -= platformSpeed * deltaSeconds * this.speedFactor;

            if (ground.x < -ground.width) {
                ground.destroy();
                this.createGround();
            }
        

            if (this.spikes && this.spikes.getChildren().length > 0) {
                this.spikes.getChildren().forEach(function (spike) {
                    if (spike.platformRef) {
                        spike.x = spike.platformRef.x;
                        spike.y = spike.platformRef.y - spike.displayHeight / 2 - 10;
                    } else {
                        spike.x -= platformSpeed * deltaSeconds * this.speedFactor;
                    }

                    if (spike.x < -spike.width) {
                        spike.destroy();
                    }
                }, this);
            }

            // Wenn der Boden aus dem Bildschirm verschwindet, erstell einen neuen Boden
            if (ground.x < -ground.width) {
                // Zerstöre den Boden und erstelle einen neuen Boden mit einer zufälligen Höhe
                ground.destroy();
                this.createGround();  // Erstelle einen neuen Boden am rechten Rand
            }
        }, this);

        // Karotten bewegen
        this.carrots.getChildren().forEach(function(carrot) {
            if (carrot.platformRef) {
            carrot.x = carrot.platformRef.x;
            carrot.y = carrot.platformRef.y - 72; // Höhe beibehalten
            } 
            else {
            carrot.x -= platformSpeed * deltaSeconds * this.speedFactor;}
        

            if (carrot.x < -carrot.width) {
            carrot.destroy();
            }
        }, this);

        // Rest von deinem bisherigen Spieler-Handling (Bewegung, Input) bleibt gleich:
        if (this.cursors.right.isDown) {
            this.player.setVelocityX(160);
            this.player.anims.play('right', true);
        } else if (this.cursors.left.isDown) {
            this.player.setVelocityX(-160);
            this.player.anims.play('left', true);
        } else {
            this.player.setVelocityX(0);
            this.player.anims.play('turns', true);
        }

        if (Phaser.Input.Keyboard.JustDown(this.cursors.up) && this.player.body.blocked.down) {
            this.player.setVelocityY(-400);
            this.player.anims.play('jump', true);
            if (this.sfxOn) this.sound.play('jump');
        }
        if (this.cursors.down.isDown) {
            this.player.setVelocityY(400);
            this.player.anims.play('godown', true);
        }
        if (this.spaceKey.isDown && this.flyingEnabled) {
            this.player.body.allowGravity = false;
            this.player.setVelocityY(-200);
            this.player.anims.play('jump', true);
        } else {
            this.player.body.allowGravity = true;
        }

    }

}
